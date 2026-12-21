/* =========================================================
   SUPPLIER LIST
   Edit this array to add, change or remove suppliers.
   Each entry needs: name, address, phone.
   The entries below are PLACEHOLDERS - replace them with real data.
   ========================================================= */
const suppliers = [
    {
        name: "Supplier Name 1",
        address: "Street / Area, City, District, State - PIN",
        phone: "+91 00000 00000"
    },
    {
        name: "Supplier Name 2",
        address: "Street / Area, City, District, State - PIN",
        phone: "+91 00000 00000"
    },
    {
        name: "Supplier Name 3",
        address: "Street / Area, City, District, State - PIN",
        phone: "+91 00000 00000"
    }
];

document.addEventListener("DOMContentLoaded", function () {
    const list = document.getElementById("supplierList");
    const search = document.getElementById("supplierSearch");
    const count = document.getElementById("supplierCount");
    const empty = document.getElementById("supplierEmpty");

    if (!list) {
        return;
    }

    // Build one table row: #, Name, Address, Phone Number
    function createRow(supplier, index) {
        const tr = document.createElement("tr");

        const no = document.createElement("td");
        no.className = "col-no";
        no.textContent = index + 1;

        const name = document.createElement("td");
        name.className = "col-name";
        name.dataset.label = "Name";
        name.textContent = supplier.name;

        const address = document.createElement("td");
        address.className = "col-address";
        address.dataset.label = "Address";
        address.textContent = supplier.address;

        const phone = document.createElement("td");
        phone.className = "col-phone";
        phone.dataset.label = "Phone Number";
        const phoneLink = document.createElement("a");
        phoneLink.href = "tel:" + supplier.phone.replace(/[^\d+]/g, "");
        phoneLink.textContent = supplier.phone;
        phone.appendChild(phoneLink);

        tr.append(no, name, address, phone);
        return tr;
    }

    function render(filter) {
        const term = (filter || "").trim().toLowerCase();
        const matches = suppliers.filter(s =>
            s.name.toLowerCase().includes(term) ||
            s.address.toLowerCase().includes(term)
        );

        list.replaceChildren(...matches.map(createRow));
        count.textContent = matches.length + " of " + suppliers.length + " suppliers";
        empty.hidden = matches.length > 0;
    }

    search.addEventListener("input", () => render(search.value));
    render("");
});
