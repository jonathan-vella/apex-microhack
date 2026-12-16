#!/usr/bin/env python3
"""Deterministically generate Challenge 4 (SkandiaMart RFI/RFP) pursuit fixtures.

Produces:
  1. skandiamart-draft-boq.xlsx — intentionally flawed inherited partner BoQ with:
       - >255-character worksheet footer (triggers xlsx_ast_cache.py footer guard first)
       - Missing/stale <v> formula caches (triggers xlsx_ast_cache.py cache check after footer fix)
       - Planted commercial/scope issues (unrequested active-active multi-region stamp,
         $0.00-masked partner managed-service row, DevTest rate note, retiring SKUs)
  2. skandiamart-draft-skus.json — companion SKU candidate list with row provenance
     matching audit_pursuit_skus_and_rates.py --audit-skus schema.
  3. skandiamart-draft-pricing-bundle.json — companion pricing ledger bundle matching
     audit_pursuit_skus_and_rates.py --validate-bundle schema (flags DevTestConsumption,
     retiring SKUs, and unresolved/zero-masked rates).
"""

from __future__ import annotations

import json
from pathlib import Path
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill

OUT_DIR = Path(__file__).resolve().parent.parent / "starter-kit" / "skandiamart-rfp"

LONG_FOOTER = (
    "CONFIDENTIAL — SKANDIAMART NORDIC RETAIL AB COMMERCIAL SCHEDULE DRAFT v0.9 — "
    "PREPARED BY LEGACY PARTNER BID DESK — DO NOT DISTRIBUTE EXTERNALLY WITHOUT "
    "WRITTEN PROCUREMENT OFFICER APPROVAL AND PURVIEW SENSITIVITY LABEL CLEARANCE — "
    "ALL PRICES SUBJECT TO FINAL BAFO RECONCILIATION AND FX ADJUSTMENT — REF SM-RFI-2026-042"
)
assert len(LONG_FOOTER) > 255, "Footer must exceed 255 characters to test xlsx_ast_cache guard"


def build_draft_workbook(target: Path, *, include_long_footer: bool = True) -> None:
    wb = Workbook()
    ws = wb.active
    ws.title = "BoQ_Draft"

    headers = [
        "Line ID",
        "Workload Component",
        "Azure Service",
        "Proposed SKU / Tier",
        "Region",
        "Price Type",
        "Qty",
        "Unit Monthly USD",
        "Extended Monthly USD",
        "Notes",
    ]
    ws.append(headers)
    header_fill = PatternFill(start_color="1F4E78", end_color="1F4E78", fill_type="solid")
    header_font = Font(color="FFFFFF", bold=True)
    for cell in ws[1]:
        cell.fill = header_fill
        cell.font = header_font

    rows = [
        [
            "L01",
            "Order Portal Compute (Primary)",
            "App Service",
            "P1v3",
            "swedencentral",
            "Consumption",
            2,
            138.70,
            "=G2*H2",
            "Primary EU portal instances",
        ],
        [
            "L02",
            "Unrequested Active-Active Secondary Stamp",
            "App Service",
            "P1v3",
            "germanywestcentral",
            "Consumption",
            2,
            138.70,
            "=G3*H3",
            "Scope bloat: RFI SM-03 specifies single-region multi-AZ MVP",
        ],
        [
            "L03",
            "Session & Catalog Cache",
            "Azure Cache for Redis",
            "Standard C1",
            "swedencentral",
            "Consumption",
            1,
            100.74,
            "=G4*H4",
            "Retiring service/tier — migrate to Azure Managed Redis",
        ],
        [
            "L04",
            "Telemetry & APM",
            "Application Insights",
            "Classic",
            "swedencentral",
            "Consumption",
            1,
            45.00,
            "=G5*H5",
            "Retiring classic Application Insights — violates SM-07",
        ],
        [
            "L05",
            "Legacy Batch Worker VM",
            "Virtual Machines",
            "Standard_B2s",
            "swedencentral",
            "DevTestConsumption",
            1,
            24.50,
            "=G6*H6",
            "Bv1 advisory SKU + prohibited DevTestConsumption rate (SM-11)",
        ],
        [
            "L06",
            "Ingress Public IP",
            "Virtual Network",
            "Basic Public IP",
            "swedencentral",
            "Consumption",
            1,
            3.65,
            "=G7*H7",
            "Retiring Basic Public IP SKU",
        ],
        [
            "L07",
            "24x7 Partner Managed Operations",
            "Partner Services",
            "Managed Ops",
            "swedencentral",
            "PartnerQuote",
            1,
            0.00,
            "=G8*H8",
            "Defect: $0.00 masks unquoted partner service — violates SM-12",
        ],
    ]

    for row in rows:
        ws.append(row)

    ws.append(["TOTAL", "Draft Monthly Total (USD)", "", "", "", "", "", "", "=SUM(I2:I8)", ""])
    ws[f"A{ws.max_row}"].font = Font(bold=True)
    ws[f"I{ws.max_row}"].font = Font(bold=True)

    if include_long_footer:
        ws.oddFooter.center.text = LONG_FOOTER

    wb.save(target)


def build_companion_skus(target: Path) -> None:
    payload = {
        "source_workbook": "skandiamart-draft-boq.xlsx",
        "sheet": "BoQ_Draft",
        "default_region": "swedencentral",
        "candidates": [
            {
                "row": 2,
                "line_id": "L01",
                "service": "App Service",
                "sku": "P1v3",
                "region": "swedencentral",
            },
            {
                "row": 4,
                "line_id": "L03",
                "service": "Azure Cache for Redis",
                "sku": "Standard C1",
                "tier": "Standard",
                "region": "swedencentral",
            },
            {
                "row": 5,
                "line_id": "L04",
                "service": "Application Insights",
                "sku": "Classic",
                "region": "swedencentral",
            },
            {
                "row": 6,
                "line_id": "L05",
                "service": "Virtual Machines",
                "sku": "Standard_B2s",
                "region": "swedencentral",
            },
            {
                "row": 7,
                "line_id": "L06",
                "service": "Public IP Addresses",
                "sku": "Basic",
                "region": "swedencentral",
            },
        ],
    }
    target.write_text(json.dumps(payload, indent=2) + "\n", encoding="utf-8")


def build_companion_pricing_bundle(target: Path) -> None:
    payload = {
        "schema_version": "retail-rate-quote-v1",
        "source_workbook": "skandiamart-draft-boq.xlsx",
        "currency": "USD",
        "region": "swedencentral",
        "items": [
            {
                "line_id": "L01",
                "workbook_row": 2,
                "serviceName": "Azure App Service",
                "armSkuName": "P1v3",
                "skuName": "P1v3",
                "armRegionName": "swedencentral",
                "type": "Consumption",
                "unitPrice": 0.19,
                "unitOfMeasure": "1 Hour",
                "monthlyCost": 277.40,
            },
            {
                "line_id": "L03",
                "workbook_row": 4,
                "serviceName": "Redis Cache",
                "armSkuName": "Standard_C1",
                "skuName": "C1",
                "productName": "Azure Cache for Redis Standard",
                "armRegionName": "swedencentral",
                "type": "Consumption",
                "unitPrice": 0.138,
                "unitOfMeasure": "1 Hour",
                "monthlyCost": 100.74,
            },
            {
                "line_id": "L05",
                "workbook_row": 6,
                "serviceName": "Virtual Machines",
                "armSkuName": "Standard_B2s",
                "skuName": "B2s",
                "armRegionName": "swedencentral",
                "type": "DevTestConsumption",
                "unitPrice": 0.03356,
                "unitOfMeasure": "1 Hour",
                "monthlyCost": 24.50,
            },
        ],
    }
    target.write_text(json.dumps(payload, indent=2) + "\n", encoding="utf-8")


def main() -> None:
    source_dir = OUT_DIR / "source"
    fixtures_dir = OUT_DIR / "fixtures"
    source_dir.mkdir(parents=True, exist_ok=True)
    fixtures_dir.mkdir(parents=True, exist_ok=True)
    build_draft_workbook(source_dir / "skandiamart-draft-boq.xlsx", include_long_footer=True)
    build_companion_skus(fixtures_dir / "skandiamart-draft-skus.json")
    build_companion_pricing_bundle(fixtures_dir / "skandiamart-draft-pricing-bundle.json")
    print("Generated SkandiaMart pursuit fixtures in", OUT_DIR)


if __name__ == "__main__":
    main()
