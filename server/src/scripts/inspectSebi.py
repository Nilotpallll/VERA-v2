# type: ignore
# pyright: reportMissingImports=false
import pandas as pd  # type: ignore
import glob
import os

files = glob.glob("data/sebi/*.xls")

if not files:
    print("No .xls files found in data/sebi/")
    exit()

for file in files:
    print("\n" + "=" * 80)
    print(f"FILE: {os.path.basename(file)}")
    print("=" * 80)

    try:
        excel = pd.ExcelFile(file, engine="xlrd")

        print(f"Sheets: {excel.sheet_names}")

        for sheet in excel.sheet_names:
            df = pd.read_excel(
                file,
                sheet_name=sheet,
                engine="xlrd"
            )

            print("\n" + "-" * 60)
            print(f"SHEET: {sheet}")
            print(f"Rows: {len(df)}")
            print(f"Columns: {len(df.columns)}")

            print("\nColumn names:")
            for column in df.columns:
                print(f"  - {column}")

            print("\nFirst 3 rows:")
            print(df.head(3).to_string(index=False))

    except Exception as error:
        print(f"\nERROR reading file: {error}")