from pathlib import Path
from decimal import Decimal, ROUND_HALF_UP
import csv
from collections import Counter

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data"

def money(value):
    return Decimal(str(value)).quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)

def read_csv(path):
    with path.open(newline="", encoding="utf-8-sig") as file:
        return list(csv.DictReader(file))

def validate():
    source = read_csv(DATA / "source_calculations.csv")
    output = read_csv(DATA / "distribution_output.csv")

    source_by_id = {r["Client ID"]: r for r in source}
    output_by_id = {}

    for row in output:
        output_by_id.setdefault(row["Client ID"], []).append(row)

    findings = []

    for client_id, source_row in source_by_id.items():
        outputs = output_by_id.get(client_id, [])

        if not outputs:
            findings.append((client_id, "Missing distribution"))
            continue

        if len(outputs) > 1:
            findings.append((client_id, "Duplicate distribution"))

        expected = money(source_row["Expected Net Amount"])
        actual = money(outputs[0]["Distributed Amount"])

        if actual != expected:
            difference = money(actual - expected)
            kind = (
                "Rounding/calculation error"
                if abs(difference) <= Decimal("0.01")
                else "Calculation error"
            )
            findings.append((client_id, kind))

    for client_id in output_by_id:
        if client_id not in source_by_id:
            findings.append((client_id, "Orphan/unexpected distribution"))

    return findings

if __name__ == "__main__":
    findings = validate()
    print(f"Total discrepancy events: {len(findings)}")
    for client_id, kind in findings:
        print(f"{client_id}: {kind}")
