/*
  AL-MAHMOOD ENTERPRISES: PRODUCTS LIST

  Nayi cheez add karne ka tareeqa:
  1. Neeche apni category dhoondein.
  2. items ki list mein naam likhein, "quotes" ke andar, aur baad mein comma lagayein.
     Misaal:  "Basmati rice", "Atta", "Nayi cheez",
  3. Commit changes dabayein. Website 1-2 minute mein khud update ho jayegi.

  Nayi category ke liye poora { ... }, block copy karein aur naam badal dein.
  image: img folder ki tasweer ka naam. Khali "" chor dein to logo wala tile aayega.
*/
window.PRODUCTS = [
  { name: "Food and groceries", image: "food", items: [
    "Basmati rice", "Wheat flour (atta)", "Cooking oil and ghee", "Sugar", "Salt", "Lentils (daal)", "Chickpeas and beans", "Spices (masala)", "Fresh fruit", "Fresh vegetables", "Meat and chicken", "Frozen food", "Eggs", "Bread and bakery", "Biscuits and snacks", "Noodles and pasta", "Pickles and sauces", "Honey and jam", "Dry fruit", "Dates", "Ration packs", "Sweets (mithai)"] },
  { name: "Beverages", image: "beverages", items: [
    "Mineral water bottles", "19 litre water bottles", "Soft drinks", "Juices", "Milk", "Tea", "Green tea", "Coffee", "Energy drinks", "Lassi and flavoured milk", "Squash and sharbat", "Drinking chocolate", "Disposable cups", "Water dispensers", "Ice"] },
  { name: "Kitchen and crockery", image: "pantry", items: [
    "Electric kettles", "Crockery sets", "Cutlery", "Mugs and glasses", "Cooking pots", "Pressure cookers", "Stoves and burners", "Microwave ovens", "Blenders and juicers", "Refrigerators", "Deep freezers", "Thermos and coolers", "Food containers", "Serving trays", "Commercial kitchen equipment"] },
  { name: "Office supplies and stationery", image: "office", items: [
    "Printing paper", "Files and binders", "Pens and pencils", "Registers", "Notebooks", "Staplers and punches", "Envelopes", "Sticky notes", "Markers and whiteboards", "Calculators", "Rubber stamps", "Desk organisers", "Paper shredders", "Laminating sheets", "Letterheads"] },
  { name: "Computers and IT", image: "it", items: [
    "Laptops", "Desktop computers", "Monitors", "Printers", "Toner and ink", "Scanners", "Keyboards and mice", "Routers and switches", "Network cable", "Servers", "UPS", "Hard drives and USBs", "Projectors", "CCTV cameras", "Biometric attendance machines", "Software licences"] },
  { name: "Mobile and electronics", image: "electronics", items: [
    "Mobile phones", "Tablets", "Chargers and cables", "Power banks", "Headphones", "Speakers", "LED TVs", "Smart watches", "Cameras", "Memory cards", "Walkie-talkies", "Telephone sets", "Batteries and cells"] },
  { name: "Furniture", image: "furniture", items: [
    "Office chairs", "Executive chairs", "Desks and tables", "Conference tables", "Workstations", "Sofas", "Cabinets and almirahs", "Storage racks", "Bookshelves", "Reception counters", "Visitor chairs", "Beds and mattresses", "Dining sets", "Plastic furniture", "Curtains and blinds", "Carpets"] },
  { name: "Electrical goods", image: "electrical", items: [
    "Cables and wires", "LED lights", "Breakers and panels", "Switches and sockets", "Extension boards", "Ceiling fans", "Exhaust fans", "Air conditioners", "Heaters and geysers", "Water pumps", "Stabilisers", "Street lights", "Emergency lights", "Conduits and fittings", "Doorbells"] },
  { name: "Solar and power", image: "solar", items: [
    "Solar panels", "Solar inverters", "Lithium batteries", "Tubular batteries", "Generators", "Solar street lights", "Solar water pumps", "Mounting structures", "DC cable", "Transformers", "Changeover switches", "Portable power stations"] },
  { name: "Construction material", image: "construction", items: [
    "Cement", "Bricks and blocks", "Steel bars (sariya)", "Sand and crush", "Paint", "Tiles", "Marble and granite", "Pipes and fittings", "Sanitary ware", "Doors and windows", "Glass and aluminium", "Wood and ply", "Waterproofing", "False ceiling", "Roof sheets", "Scaffolding"] },
  { name: "Tools and hardware", image: "tools", items: [
    "Drill machines", "Grinders", "Hammers", "Spanner sets", "Screwdrivers", "Tool boxes", "Measuring tapes", "Ladders", "Welding machines", "Nuts, bolts and screws", "Locks and hinges", "Saws and blades", "Air compressors", "Adhesives", "Ropes and chains"] },
  { name: "Industrial and machinery", image: "industrial", items: [
    "Forklifts and lifters", "Pallet trucks", "Drums and barrels", "Lubricants", "Bearings", "Motors", "Gears and belts", "Valves", "Industrial pumps", "Conveyor parts", "Weighing scales", "Industrial chemicals", "Steel sheets", "Machine spare parts"] },
  { name: "Safety equipment", image: "safety", items: [
    "Fire extinguishers", "Safety helmets", "Work gloves", "Safety shoes", "Safety vests", "Goggles", "Ear protection", "Safety harness", "Traffic cones", "Smoke alarms", "Fire hoses", "Warning signs", "Barriers", "Raincoats"] },
  { name: "Cleaning and janitorial", image: "cleaning", items: [
    "Detergents", "Floor cleaners", "Mops and buckets", "Brooms and brushes", "Tissue rolls", "Dustbins", "Garbage bags", "Hand wash", "Air fresheners", "Glass cleaner", "Toilet cleaner", "Vacuum cleaners", "Dispensers", "Insect spray"] },
  { name: "Medical and first aid", image: "medical", items: [
    "First aid boxes", "Face masks", "Medical gloves", "Sanitizer", "Thermometers", "BP machines", "Stethoscopes", "Wheelchairs", "Stretchers", "Hospital beds", "Cotton and bandages", "Clinic furniture", "Lab equipment", "Oxygen cylinders"] },
  { name: "Personal and baby care", image: "care", items: [
    "Soap", "Shampoo", "Toothpaste and brushes", "Lotions and creams", "Baby diapers", "Baby bottles", "Wet wipes", "Tissue boxes", "Shaving items", "Perfumes", "Hygiene kits", "Cosmetics", "Hair oil"] },
  { name: "Uniforms and textiles", image: "clothing", items: [
    "Staff uniforms", "School uniforms", "Printed T-shirts", "Polo shirts", "Caps", "Jackets", "Coveralls", "Fabric rolls", "Shoes", "Socks", "Towels", "Blankets", "Shawls", "Tailoring"] },
  { name: "Schools and laboratories", image: "school", items: [
    "School bags", "Textbooks", "Desks and benches", "Whiteboards", "Globes and maps", "Science lab items", "Art and craft supplies", "Educational toys", "Library books", "Playground equipment", "Student ID cards", "School bells"] },
  { name: "Sports and trophies", image: "sports", items: [
    "Cricket kits", "Footballs", "Badminton sets", "Table tennis", "Volleyballs", "Gym equipment", "Dumbbells", "Trophies and medals", "Sports uniforms", "Nets and goals", "Indoor games", "Bicycles"] },
  { name: "Hotels and bedding", image: "hotel", items: [
    "Bed sheets", "Pillows", "Mattresses", "Quilts and duvets", "Towels and bathrobes", "Room amenities", "Table linen", "Lamps", "Mini fridges", "Luggage trolleys", "Curtains", "Housekeeping trolleys", "Room kettles"] },
  { name: "Events and decoration", image: "events", items: [
    "Tents and marquees", "Event chairs and tables", "Sound systems", "Stage and backdrop", "Decoration lights", "Balloons", "Flowers", "Catering", "Shields and awards", "Banners and standees", "Red carpet", "Fireproof canopies"] },
  { name: "Vehicles and spare parts", image: "auto", items: [
    "Tyres", "Vehicle batteries", "Engine oil", "Filters", "Brake parts", "Car accessories", "Motorcycle parts", "Truck parts", "Jacks and tool kits", "Seat covers", "Vehicle lights", "Car care products", "Rickshaw parts"] },
  { name: "Agriculture and garden", image: "garden", items: [
    "Seeds", "Fertiliser", "Plants and pots", "Watering cans", "Garden tools", "Spray machines", "Tractor parts", "Irrigation pipes", "Artificial grass", "Animal feed", "Lawn mowers", "Greenhouse sheets", "Tarpaulin"] },
  { name: "Packaging, printing and gifts", image: "packaging", items: [
    "Cartons", "Printed bags", "Packing tape", "Bubble wrap", "Labels and stickers", "Visiting cards", "Brochures and flyers", "Banners", "Calendars and diaries", "Corporate gifts", "Gift boxes", "Souvenirs", "Mugs with logo", "Sign boards"] },
  { name: "Services and transport", image: "delivery", items: [
    "Transport and loading", "Installation", "Repair and maintenance", "AC servicing", "Painting work", "Electrical work", "Plumbing", "Janitorial staff", "Pest control", "Office renovation", "Equipment on rent", "Import and sourcing"] }
];

// Conveyor belt: [picture name, item name, height in pixels]
window.BELT = [
  ["rice", "Basmati rice", 128], ["laptop", "Laptops", 112], ["tyre", "Tyres", 138], ["can", "Soft drinks", 88], ["chair", "Office chairs", 160], ["firstaid", "First aid boxes", 112],
  ["solar", "Solar panels", 122], ["football", "Footballs", 96], ["paint", "Paint", 112], ["shirt", "Printed T-shirts", 140], ["extinguisher", "Fire extinguishers", 146], ["drinks", "Juices", 126],
  ["drill", "Drill machines", 108], ["plant", "Plants and pots", 138], ["kettle", "Electric kettles", 114], ["globe", "Globes and maps", 130], ["helmet", "Safety helmets", 78], ["backpack", "School bags", 126], ["bulb", "LED lights", 96], ["carton", "Cartons", 98]
];
