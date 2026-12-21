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

    function createItem(supplier) {
        const li = document.createElement("li");
        li.className = "supplier-item";

        const name = document.createElement("div");
        name.className = "supplier-name";
        const avatar = document.createElement("span");
        avatar.className = "supplier-avatar";
        avatar.textContent = supplier.name.trim().charAt(0).toUpperCase();
        const nameText = document.createElement("strong");
        nameText.textContent = supplier.name;
        name.append(avatar, nameText);

        const address = document.createElement("div");
        address.className = "supplier-address";
        address.innerHTML = '<i class="fa-solid fa-location-dot"></i>';
        const addressText = document.createElement("span");
        addressText.textContent = supplier.address;
        address.appendChild(addressText);

        const phone = document.createElement("a");
        phone.className = "supplier-phone";
        phone.href = "tel:" + supplier.phone.replace(/[^\d+]/g, "");
        phone.innerHTML = '<i class="fa-solid fa-phone"></i>';
        const phoneText = document.createElement("span");
        phoneText.textContent = supplier.phone;
        phone.appendChild(phoneText);

        li.append(name, address, phone);
        return li;
    }

    function render(filter) {
        const term = (filter || "").trim().toLowerCase();
        const matches = suppliers.filter(s =>
            s.name.toLowerCase().includes(term) ||
            s.address.toLowerCase().includes(term)
        );

        list.replaceChildren(...matches.map(createItem));
        count.textContent = matches.length + " of " + suppliers.length + " suppliers";
        empty.hidden = matches.length > 0;
    }

    search.addEventListener("input", () => render(search.value));
    render("");
});
