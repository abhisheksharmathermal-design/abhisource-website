"""Builds public/downloads/AbhiSource-Valve-RFQ-Template.xlsx.

Run from the repo root:  python3 scripts/make-rfq-template.py
Needs openpyxl (pip install openpyxl). Re-run after editing the columns below.
"""
from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.worksheet.datavalidation import DataValidation

OUT = "public/downloads/AbhiSource-Valve-RFQ-Template.xlsx"
NAVY = "06162B"
COPPER = "C58B52"
PAPER = "F6F1EA"
thin = Side(style="thin", color="C9C2B8")
border = Border(left=thin, right=thin, top=thin, bottom=thin)
head_font = Font(name="Calibri", bold=True, color="FFFFFF", size=11)
head_fill = PatternFill("solid", fgColor=NAVY)
label_fill = PatternFill("solid", fgColor=PAPER)
wrap = Alignment(wrap_text=True, vertical="top")

wb = Workbook()

# ---- Sheet 1: Project details ----
ws = wb.active
ws.title = "Project details"
ws["A1"] = "AbhiSource · Valve RFQ"
ws["A1"].font = Font(size=16, bold=True, color=NAVY)
ws["A2"] = "Fill in this sheet and the 'Line items' sheet, then attach the file to the RFQ form on our website, or send it on WhatsApp +91 91737 23986 or by email to abhisource.india@gmail.com."
ws["A2"].alignment = wrap
ws.merge_cells("A2:D2")
ws.row_dimensions[2].height = 48

fields = [
    ("Company name", ""),
    ("Contact person", ""),
    ("Email", ""),
    ("Mobile / WhatsApp", ""),
    ("GSTIN (Indian buyers)", ""),
    ("Project / plant name", ""),
    ("End user / industry", "e.g. sugar mill, water supply scheme, chemical plant"),
    ("Delivery city", ""),
    ("Delivery country", "India"),
    ("Required by (date)", ""),
    ("Consultant / specification reference", "e.g. tender no., spec no., datasheet no."),
    ("Third-party inspection", "e.g. none / buyer's own / third-party agency name"),
    ("Documents needed", "e.g. hydro test report, EN 10204 3.1 MTC, GA drawing, IBR Form III-C"),
    ("Payment terms you expect", ""),
    ("Other notes", ""),
]
ws["A4"], ws["B4"], ws["C4"] = "Field", "Your entry", "Example / hint"
for c in ("A4", "B4", "C4"):
    ws[c].font = head_font
    ws[c].fill = head_fill
for i, (label, hint) in enumerate(fields, start=5):
    ws.cell(i, 1, label).fill = label_fill
    ws.cell(i, 1).font = Font(bold=True, color=NAVY)
    ws.cell(i, 2, "India" if label == "Delivery country" else "")
    ws.cell(i, 3, "" if label == "Delivery country" else hint).font = Font(italic=True, color="7A7468")
    for col in (1, 2, 3):
        ws.cell(i, col).border = border
        ws.cell(i, col).alignment = wrap
ws.column_dimensions["A"].width = 34
ws.column_dimensions["B"].width = 44
ws.column_dimensions["C"].width = 56

# ---- Sheet 2: Line items ----
li = wb.create_sheet("Line items")
cols = [
    ("Sr", 5), ("Valve type", 18), ("Size (NB / DN / inch)", 14), ("Pressure class / rating", 16),
    ("Body material", 16), ("Trim", 14), ("Seat", 12), ("End connection", 16), ("Operation", 16),
    ("Design / standard", 20), ("Quantity", 10), ("Media / service", 18), ("Temperature (°C)", 14),
    ("Working pressure", 14), ("Documents", 22), ("Inspection", 18), ("Remarks", 28),
]
for j, (name, width) in enumerate(cols, start=1):
    c = li.cell(1, j, name)
    c.font = head_font
    c.fill = head_fill
    c.alignment = Alignment(wrap_text=True, vertical="center")
    c.border = border
    li.column_dimensions[c.column_letter].width = width
li.row_dimensions[1].height = 34
example = [1, "Gate valve", "150 NB", "Class 150", "ASTM A216 WCB", "13Cr", "Metal", "Flanged RF, ASME B16.5",
           "Handwheel", "API 600", "12 nos", "Steam", "200", "10 bar(g)", "Hydro test report, EN 10204 3.1 MTC",
           "Pre-dispatch, buyer's own", "EXAMPLE ROW - delete or overwrite"]
for j, v in enumerate(example, start=1):
    c = li.cell(2, j, v)
    c.font = Font(italic=True, color="7A7468")
    c.fill = PatternFill("solid", fgColor="FBF8F3")
    c.border = border
    c.alignment = wrap
for r in range(3, 53):
    li.cell(r, 1, r - 2)
    for j in range(1, len(cols) + 1):
        li.cell(r, j).border = border
        li.cell(r, j).alignment = wrap
li.freeze_panes = "B2"

types = ("Gate valve,Globe valve,Ball valve,Butterfly valve,Check valve (swing),Check valve (dual plate),"
         "Knife gate valve,Plug valve,Y-strainer,Basket strainer,Control / actuated valve,Valve casting,Other")
dv = DataValidation(type="list", formula1=f'"{types}"', allow_blank=True)
dv.error = "Pick from the list or type in Remarks"
dv.showErrorMessage = False
li.add_data_validation(dv)
dv.add("B3:B52")
ops = DataValidation(type="list", formula1='"Lever,Handwheel,Gear operated,Pneumatic actuator,Electric actuator,Self-acting"', allow_blank=True)
ops.showErrorMessage = False
li.add_data_validation(ops)
ops.add("I3:I52")

# ---- Sheet 3: How to fill ----
hw = wb.create_sheet("How to fill")
hw.column_dimensions["A"].width = 26
hw.column_dimensions["B"].width = 90
hw["A1"] = "How to fill this RFQ"
hw["A1"].font = Font(size=14, bold=True, color=NAVY)
tips = [
    ("One line per item", "Use one row for each distinct valve: a change in size, rating, material or end connection is a new row."),
    ("Size", "State the unit: NB / DN (mm) or inch. 'DN 100' and '4 in' are the same size."),
    ("Pressure class", "e.g. PN 10, PN 16, Class 150, Class 300, 800#. If unsure, give working pressure and temperature."),
    ("Body material", "e.g. CI (IS 210 FG 260), DI, ASTM A216 WCB, A352 LCB, A351 CF8 / CF8M. Write 'equivalent acceptable' if it is."),
    ("Trim and seat", "Trim: e.g. 13Cr, SS 316, Stellite. Seat: e.g. EPDM, NBR, PTFE, metal."),
    ("End connection", "Flanged (state drilling standard, e.g. ASME B16.5 / IS 6392 / EN 1092), screwed, socket weld, butt weld, wafer, lug."),
    ("Design / standard", "e.g. API 600, API 6D, BS 1873, IS 14846, IS 13095, API 609. Use your consultant's specification if there is one."),
    ("Service conditions", "Media, temperature and working pressure help factories choose the right trim and seat."),
    ("Documents", "List what you need with the quote, e.g. hydro test report, EN 10204 3.1 MTC, GA drawing, IBR certificate for steam lines."),
    ("Replacement of an old valve", "Add a nameplate photo and the old make and model in Remarks. We source an Indian equivalent for your evaluation."),
    ("Prices", "AbhiSource sends you up to 3 factory quotes side by side. You pay the factory rate; AbhiSource adds no markup."),
]
for i, (k, v) in enumerate(tips, start=3):
    hw.cell(i, 1, k).font = Font(bold=True, color=NAVY)
    hw.cell(i, 2, v).alignment = wrap
    hw.row_dimensions[i].height = 34
hw.cell(len(tips) + 4, 1, "Contact").font = Font(bold=True, color=COPPER)
hw.cell(len(tips) + 4, 2, "WhatsApp / Phone +91 91737 23986 · abhisource.india@gmail.com · Ahmedabad, Gujarat, India")

wb.properties.title = "AbhiSource Valve RFQ Template"
wb.properties.creator = "AbhiSource"
wb.save(OUT)
print("wrote", OUT)
