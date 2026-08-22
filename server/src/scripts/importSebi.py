# type: ignore
# pyright: reportMissingImports=false, reportGeneralTypeIssues=false, reportOptionalMemberAccess=false
import os
from urllib.parse import urlparse, unquote

import pandas as pd  # type: ignore
import psycopg2  # type: ignore
from psycopg2.extras import execute_values  # type: ignore
from dotenv import load_dotenv  # type: ignore



# ============================================================
# VERA - SEBI DATABASE IMPORTER
# ============================================================

BASE_DIR = os.path.abspath(
    os.path.join(os.path.dirname(__file__), "../..")
)

ENV_FILE = os.path.join(BASE_DIR, ".env")
DATA_DIR = os.path.join(BASE_DIR, "data", "sebi")

load_dotenv(ENV_FILE)


# ============================================================
# FILE -> SUPABASE TABLE MAPPING
# ============================================================

DATASETS = {
    "Investment Adviser as on Aug 21 2026.xls":
        "sebi_investment_advisers",

    "Registered Foreign Venture Capital Investors as on Aug 21 2026.xls":
        "sebi_fvcis",

    "Registered Portfolio Managers as on Aug 21 2026.xls":
        "sebi_portfolio_managers",

    "Research Analyst as on Aug 21 2026.xls":
        "sebi_research_analysts",
}


# ============================================================
# DATABASE COLUMNS
# ============================================================

COLUMNS = [
    "name",
    "registration_no",
    "contact_person",
    "address",
    "email",
    "telephone",
    "fax",
    "city",
    "state",
    "pincode",
    "correspondence_address",
    "correspondence_email",
    "correspondence_telephone",
    "correspondence_fax",
    "correspondence_city",
    "correspondence_state",
    "correspondence_pincode",
    "validity_from",
    "validity_to",
    "country",
]


# ============================================================
# CONFIGURATION
# ============================================================

BATCH_SIZE = 500


# ============================================================
# CLEANING HELPERS
# ============================================================

def clean_value(value):
    """
    Convert NaN / NaT / empty strings to None.
    Preserve meaningful values as strings.
    """

    if value is None:
        return None

    try:
        if pd.isna(value):
            return None
    except Exception:
        pass

    value = str(value).strip()

    if not value:
        return None

    # Prevent pandas from converting things like
    # 400020 -> "400020.0"
    if value.endswith(".0"):
        try:
            number = float(value)

            if number.is_integer():
                return str(int(number))

        except Exception:
            pass

    return value


def normalize_registration(value):
    """
    Normalize SEBI registration numbers.

    Example:
        " INP000000187 "
        ->
        "INP000000187"
    """

    value = clean_value(value)

    if not value:
        return None

    return value.upper().strip()


# ============================================================
# DATABASE CONNECTION
# ============================================================

def get_connection():

    database_url = os.getenv("DATABASE_URL")

    if not database_url:
        raise RuntimeError(
            "DATABASE_URL is missing from server/.env"
        )

    print("[DB] Connecting to Supabase PostgreSQL...")

    try:
        parsed = urlparse(database_url)

        if not parsed.hostname:
            raise RuntimeError(
                "Could not parse PostgreSQL hostname "
                "from DATABASE_URL"
            )

        username = unquote(parsed.username or "")
        password = unquote(parsed.password or "")
        database = parsed.path.lstrip("/") or "postgres"
        port = parsed.port or 5432

        print("[DB] Host:", parsed.hostname)
        print("[DB] Port:", port)
        print("[DB] User:", username)
        print("[DB] Database:", database)
        print("[DB] SSL: enabled")

        connection = psycopg2.connect(
            host=parsed.hostname,
            port=port,
            user=username,
            password=password,
            dbname=database,
            sslmode="require",
            connect_timeout=15
        )

        print("[DB] PostgreSQL connection established.")

        return connection

    except Exception as error:
        print("[DB] PostgreSQL connection failed.")
        raise error


# ============================================================
# READ EXCEL DATASET
# ============================================================

def read_dataset(file_path):

    filename = os.path.basename(file_path)

    print()
    print(f"[FILE] Reading: {filename}")

    if not os.path.exists(file_path):
        raise FileNotFoundError(
            f"SEBI file not found: {file_path}"
        )

    # SEBI Excel structure:
    #
    # Row 0 -> title
    # Row 1 -> section heading
    # Row 2 -> column heading
    # Row 3+ -> actual records
    #
    # Therefore header=None and iloc[3:].

    df = pd.read_excel(
        file_path,
        sheet_name="Data",
        header=None,
        engine="xlrd"
    )

    print(f"[FILE] Raw rows: {len(df)}")
    print(f"[FILE] Raw columns: {len(df.columns)}")

    if len(df.columns) < 20:
        raise ValueError(
            f"{filename}: expected at least 20 columns, "
            f"found {len(df.columns)}"
        )

    # Remove SEBI header rows.
    df = df.iloc[3:].copy()

    # Keep only the 20 actual SEBI fields.
    df = df.iloc[:, :20]

    df.columns = COLUMNS

    # Remove rows where both name and registration number
    # are missing.
    df = df.dropna(
        how="all",
        subset=[
            "name",
            "registration_no"
        ]
    )

    print(
        f"[FILE] Data rows after cleanup: {len(df)}"
    )

    return df


# ============================================================
# PREPARE ROWS
# ============================================================

def prepare_rows(df, filename):

    rows = []

    skipped_no_registration = 0

    duplicate_registration_numbers = set()

    # Dictionary gives us deterministic deduplication.
    #
    # Key:
    #     registration number
    #
    # Value:
    #     complete database row
    #
    # If the same registration number occurs more than once,
    # the LAST occurrence is retained.

    unique_records = {}

    for _, record in df.iterrows():

        name = clean_value(record["name"])

        registration_no = normalize_registration(
            record["registration_no"]
        )

        # Registration number is mandatory for
        # SEBI verification.
        if not registration_no:
            skipped_no_registration += 1
            continue

        values = [
            name,
            registration_no,

            clean_value(record["contact_person"]),
            clean_value(record["address"]),
            clean_value(record["email"]),
            clean_value(record["telephone"]),
            clean_value(record["fax"]),
            clean_value(record["city"]),
            clean_value(record["state"]),
            clean_value(record["pincode"]),

            clean_value(
                record["correspondence_address"]
            ),
            clean_value(
                record["correspondence_email"]
            ),
            clean_value(
                record["correspondence_telephone"]
            ),
            clean_value(
                record["correspondence_fax"]
            ),
            clean_value(
                record["correspondence_city"]
            ),
            clean_value(
                record["correspondence_state"]
            ),
            clean_value(
                record["correspondence_pincode"]
            ),

            clean_value(record["validity_from"]),
            clean_value(record["validity_to"]),
            clean_value(record["country"]),
        ]

        if registration_no in unique_records:

            duplicate_registration_numbers.add(
                registration_no
            )

        # Last occurrence wins.
        unique_records[registration_no] = values

    rows = list(unique_records.values())

    print(
        f"[IMPORT] Valid records: {len(rows)}"
    )

    if skipped_no_registration:
        print(
            "[IMPORT] Skipped records without "
            f"registration number: "
            f"{skipped_no_registration}"
        )

    if duplicate_registration_numbers:

        print(
            "[IMPORT] Duplicate registration numbers "
            f"removed: "
            f"{len(duplicate_registration_numbers)}"
        )

        # Show a small sample, useful for debugging
        # without flooding the terminal.
        sample = list(
            duplicate_registration_numbers
        )[:10]

        print(
            "[IMPORT] Duplicate sample:",
            ", ".join(sample)
        )

    return rows


# ============================================================
# DATABASE UPSERT
# ============================================================

def upsert_rows(
    connection,
    table_name,
    rows,
    source_file
):

    if not rows:
        return 0

    columns_sql = ", ".join(COLUMNS)

    query = f"""
        INSERT INTO {table_name} (
            {columns_sql},
            source_file
        )
        VALUES %s

        ON CONFLICT (registration_no)

        DO UPDATE SET

            name = EXCLUDED.name,

            contact_person =
                EXCLUDED.contact_person,

            address =
                EXCLUDED.address,

            email =
                EXCLUDED.email,

            telephone =
                EXCLUDED.telephone,

            fax =
                EXCLUDED.fax,

            city =
                EXCLUDED.city,

            state =
                EXCLUDED.state,

            pincode =
                EXCLUDED.pincode,

            correspondence_address =
                EXCLUDED.correspondence_address,

            correspondence_email =
                EXCLUDED.correspondence_email,

            correspondence_telephone =
                EXCLUDED.correspondence_telephone,

            correspondence_fax =
                EXCLUDED.correspondence_fax,

            correspondence_city =
                EXCLUDED.correspondence_city,

            correspondence_state =
                EXCLUDED.correspondence_state,

            correspondence_pincode =
                EXCLUDED.correspondence_pincode,

            validity_from =
                EXCLUDED.validity_from,

            validity_to =
                EXCLUDED.validity_to,

            country =
                EXCLUDED.country,

            source_file =
                EXCLUDED.source_file
    """

    total_imported = 0

    # Process in smaller batches.
    # This prevents huge SQL statements and makes
    # the importer more stable.

    for start in range(
        0,
        len(rows),
        BATCH_SIZE
    ):

        batch = rows[
            start:start + BATCH_SIZE
        ]

        values = [
            tuple(row) + (source_file,)
            for row in batch
        ]

        with connection.cursor() as cursor:

            execute_values(
                cursor,
                query,
                values,
                page_size=BATCH_SIZE
            )

        total_imported += len(batch)

        print(
            f"[IMPORT] {table_name}: "
            f"{total_imported}/{len(rows)} processed"
        )

    return total_imported


# ============================================================
# IMPORT ONE DATASET
# ============================================================

def import_dataset(
    connection,
    filename,
    table_name
):

    print()
    print("-" * 70)
    print(f"[DATASET] {filename}")
    print(f"[TABLE]   {table_name}")
    print("-" * 70)

    file_path = os.path.join(
        DATA_DIR,
        filename
    )

    df = read_dataset(file_path)

    rows = prepare_rows(
        df,
        filename
    )

    if not rows:

        print(
            f"[IMPORT] No valid records found "
            f"for {table_name}"
        )

        return 0

    imported = upsert_rows(
        connection,
        table_name,
        rows,
        filename
    )

    print(
        f"[IMPORT] {table_name}: "
        f"{imported} records imported/updated"
    )

    return imported


# ============================================================
# VERIFY IMPORTED COUNTS
# ============================================================

def verify_table_counts(connection):

    print()
    print("=" * 70)
    print("                 DATABASE VERIFICATION")
    print("=" * 70)

    for table_name in DATASETS.values():

        query = f"""
            SELECT COUNT(*)
            FROM {table_name}
        """

        with connection.cursor() as cursor:

            cursor.execute(query)

            count = cursor.fetchone()[0]

        print(
            f"[VERIFY] {table_name}: "
            f"{count} records"
        )


# ============================================================
# MAIN
# ============================================================

def main():

    print()
    print("=" * 70)
    print("             VERA SEBI DATABASE IMPORT")
    print("=" * 70)
    print()

    print(
        f"[DATA] Directory: {DATA_DIR}"
    )

    connection = None

    total_processed = 0

    try:

        # ----------------------------------------------------
        # Connect
        # ----------------------------------------------------

        connection = get_connection()

        # ----------------------------------------------------
        # Import all four datasets
        # ----------------------------------------------------

        for filename, table_name in DATASETS.items():

            count = import_dataset(
                connection,
                filename,
                table_name
            )

            total_processed += count

        # ----------------------------------------------------
        # Commit EVERYTHING together
        # ----------------------------------------------------

        connection.commit()

        print()
        print("=" * 70)
        print("             SEBI IMPORT SUCCESSFUL")
        print("=" * 70)

        print(
            f"Total records processed: "
            f"{total_processed}"
        )

        # ----------------------------------------------------
        # Verify actual DB counts
        # ----------------------------------------------------

        verify_table_counts(
            connection
        )

        print()
        print("Supabase tables:")

        for table_name in DATASETS.values():

            print(
                f"  - {table_name}"
            )

        print()

    except Exception as error:

        # IMPORTANT:
        # If ANY dataset fails, rollback the entire
        # transaction so we don't end up with a
        # partially imported SEBI database.

        if connection:

            connection.rollback()

        print()
        print("=" * 70)
        print("             SEBI IMPORT FAILED")
        print("=" * 70)
        print()

        print(
            "Error type:",
            type(error).__name__
        )

        print(
            "Error:",
            str(error)
        )

        print()
        print(
            "[DB] Transaction rolled back."
        )

        raise

    finally:

        if connection:

            connection.close()

            print(
                "[DB] Connection closed."
            )


# ============================================================
# ENTRY POINT
# ============================================================

if __name__ == "__main__":
    main()