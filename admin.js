
const SUPABASE_URL = "https://hetxmglvzahyonumrfjd.supabase.co";
const SUPABASE_KEY = "sb_publishable_pSFR9tE4v-guRs04WYqHyA__UBnRiIS";

const ADMIN_UID = "b08fb46e-78f0-4c29-92bc-c3284f06fe26";

let allBookings = [];

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

const loginForm = document.getElementById("loginForm");
const dashboard = document.getElementById("dashboard");
const loginMessage = document.getElementById("loginMessage");
const bookingMessage = document.getElementById("bookingMessage");
const bookingList = document.getElementById("bookingList");

loginForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    loginMessage.textContent = "Logging in...";

    const email = document.getElementById("adminEmail").value.trim();
    const password = document.getElementById("adminPassword").value;

    const { data, error } = await supabaseClient.auth.signInWithPassword({
        email: email,
        password: password
    });

    if (error) {
        loginMessage.textContent = "Login Error: " + error.message;
        return;
    }

    if (data.user.id !== ADMIN_UID) {
        await supabaseClient.auth.signOut();
        loginMessage.textContent = "Access denied. Admin only.";
        return;
    }

    loginForm.style.display = "none";
    dashboard.style.display = "block";

    loginMessage.textContent = "";

    loadBookings();
});



async function loadBookings() {
    bookingMessage.textContent = "Loading bookings...";
    bookingList.innerHTML = "";

    const { data, error } = await supabaseClient
        .from("bookings")
        .select("*")
        .order("created_at", { ascending: false });

    if (error) {
        bookingMessage.textContent = "Error: " + error.message;
        return;
    }

    allBookings = data || [];


// Update booking summary cards

document.getElementById("totalCount").textContent =
    allBookings.length;

document.getElementById("pendingCount").textContent =
    allBookings.filter(b => b.status === "Pending").length;

document.getElementById("confirmedCount").textContent =
    allBookings.filter(b => b.status === "Confirmed").length;

document.getElementById("rejectedCount").textContent =
    allBookings.filter(b => b.status === "Rejected").length;

    displayBookings();
}

function displayBookings() {
    const searchText = document
        .getElementById("searchBooking")
        .value.toLowerCase()
        .trim();

    const selectedStatus = document
        .getElementById("statusFilter")
        .value;

    const filteredBookings = allBookings.filter(function (booking) {

        const matchesSearch =
            booking.guest_name.toLowerCase().includes(searchText) ||
            booking.guest_mobile.includes(searchText);

        const matchesStatus =
            selectedStatus === "All" ||
            booking.status === selectedStatus;

        return matchesSearch && matchesStatus;
    });

    bookingList.innerHTML = "";

    bookingMessage.textContent =
        "Showing " + filteredBookings.length +
        " of " + allBookings.length + " bookings";

    if (filteredBookings.length === 0) {
        bookingList.textContent = "No matching bookings found.";
        return;
    }

    filteredBookings.forEach(function (booking) {

        const card = document.createElement("div");
        card.className = "admin-booking-card";

        const heading = document.createElement("h3");
        heading.textContent = booking.guest_name;

        heading.className = "booking-card-title";

        const details = document.createElement("p");
        details.className = "booking-card-info";

        details.textContent =
            "Mobile: " + booking.guest_mobile +
            " | Room: " + booking.room_type +
            " | Guests: " + booking.guest_count +
            " | Check-in: " + booking.check_in +
            " | Check-out: " + booking.check_out;

            const bookingDate = document.createElement("p");

bookingDate.textContent =
    "Booking Received: " +
    new Date(booking.created_at).toLocaleString("en-IN", {
        dateStyle: "medium",
        timeStyle: "short"
    });

        const request = document.createElement("p");
        request.className = "booking-card-request";
        request.textContent =
            "Special Request: " + (booking.special_request || "None");

        const statusText = document.createElement("p");
        statusText.className = "booking-card-status";
        statusText.textContent = "Booking Status: " + booking.status;

        const statusSelect = document.createElement("select");
        statusSelect.className = "booking-status-select";

        ["Pending", "Confirmed", "Rejected"].forEach(function (status) {
            const option = document.createElement("option");
            option.value = status;
            option.textContent = status;
            statusSelect.appendChild(option);
        });

        statusSelect.value = booking.status;

        const updateButton = document.createElement("button");
        updateButton.className = "admin-action-button update-action";
        updateButton.textContent = "Update Status";

        updateButton.addEventListener("click", async function () {
            updateButton.disabled = true;
            updateButton.textContent = "Updating...";

            const { error } = await supabaseClient
                .from("bookings")
                .update({ status: statusSelect.value })
                .eq("id", booking.id);

            if (error) {
                alert("Status Update Error: " + error.message);
                updateButton.disabled = false;
                updateButton.textContent = "Update Status";
                return;
            }

            alert("Booking status updated!");
            await loadBookings();
        });

        card.appendChild(heading);
        card.appendChild(details);
        card.appendChild(bookingDate);
        card.appendChild(request);
        card.appendChild(statusText);
        card.appendChild(statusSelect);
        card.appendChild(updateButton);

// View Booking Details Button
const viewButton = document.createElement("button");

viewButton.textContent = "View Details";
viewButton.className = "admin-action-button view-action";

viewButton.addEventListener("click", function () {

    const dialog = document.createElement("dialog");
    dialog.className = "booking-dialog";

    const header = document.createElement("div");
    header.className = "booking-dialog-header";

    const title = document.createElement("h2");
    title.textContent = "Booking Details";

    const closeIcon = document.createElement("button");
    closeIcon.className = "dialog-close";
    closeIcon.textContent = "×";
    closeIcon.setAttribute("aria-label", "Close");

    closeIcon.addEventListener("click", function () {
        dialog.close();
    });

    header.append(title, closeIcon);

    // Guest Information
    const guestSection = document.createElement("section");
    guestSection.className = "detail-section";

    const guestHeading = document.createElement("h3");
    guestHeading.textContent = "Guest Information";

    const guestGrid = document.createElement("div");
    guestGrid.className = "detail-grid";

    const guestFields = [
        ["Guest Name", booking.guest_name],
        ["Mobile Number", booking.guest_mobile],
        ["Room Type", booking.room_type],
        ["Total Guests", booking.guest_count]
    ];

    guestFields.forEach(function (field) {
        const item = document.createElement("div");
        item.className = "detail-item";

        const label = document.createElement("span");
        label.textContent = field[0];

        const value = document.createElement("strong");
        value.textContent = field[1];

        item.append(label, value);
        guestGrid.appendChild(item);
    });

    guestSection.append(guestHeading, guestGrid);

    // Stay Details
    const staySection = document.createElement("section");
    staySection.className = "detail-section";

    const stayHeading = document.createElement("h3");
    stayHeading.textContent = "Stay Details";

    const dateGrid = document.createElement("div");
    dateGrid.className = "date-grid";

    [
        ["Check-in", booking.check_in],
        ["Check-out", booking.check_out]
    ].forEach(function (field) {
        const item = document.createElement("div");
        item.className = "date-item";

        const label = document.createElement("span");
        label.textContent = field[0];

        const value = document.createElement("strong");
        value.textContent = field[1];

        item.append(label, value);
        dateGrid.appendChild(item);
    });

    staySection.append(stayHeading, dateGrid);

    // Booking Status
    const statusSection = document.createElement("div");
    statusSection.className = "detail-status";

    const statusLabel = document.createElement("span");
    statusLabel.textContent = "Booking Status";

    const statusBadge = document.createElement("strong");
    statusBadge.textContent = booking.status || "Pending";
    statusBadge.className =
        "status-badge " + (booking.status || "Pending").toLowerCase();

    statusSection.append(statusLabel, statusBadge);

    // Booking Received
    const received = document.createElement("p");
    received.className = "booking-received";

    const receivedLabel = document.createElement("strong");
    receivedLabel.textContent = "Booking Received: ";

    received.append(
        receivedLabel,
        document.createTextNode(
            new Date(booking.created_at).toLocaleString("en-IN")
        )
    );

    // Special Request
    const requestSection = document.createElement("section");
    requestSection.className = "request-section";

    const requestHeading = document.createElement("h3");
    requestHeading.textContent = "Special Request";

    const requestText = document.createElement("p");
    requestText.textContent = booking.special_request || "No special request";

    requestSection.append(requestHeading, requestText);

    // Footer
    const footer = document.createElement("div");
    footer.className = "dialog-footer";

    const closeButton = document.createElement("button");
    closeButton.textContent = "Close";
    closeButton.className = "dialog-close-button";

    closeButton.addEventListener("click", function () {
        dialog.close();
    });

    footer.appendChild(closeButton);

    dialog.append(
        header,
        guestSection,
        staySection,
        statusSection,
        received,
        requestSection,
        footer
    );

    document.body.appendChild(dialog);
    dialog.showModal();

    dialog.addEventListener("close", function () {
        dialog.remove();
    });
});

card.appendChild(viewButton);


// Delete Booking Button
const deleteButton = document.createElement("button");

deleteButton.textContent = "Delete Booking";
deleteButton.className = "admin-action-button delete-action";

deleteButton.addEventListener("click", async function () {

    const confirmDelete = confirm(
        "Are you sure you want to delete this booking?"
    );

    if (!confirmDelete) {
        return;
    }

    deleteButton.disabled = true;
    deleteButton.textContent = "Deleting...";

    const { error } = await supabaseClient
        .from("bookings")
        .delete()
        .eq("id", booking.id);

    if (error) {
        alert("Delete Error: " + error.message);
        deleteButton.disabled = false;
        deleteButton.textContent = "Delete Booking";
        return;
    }

    alert("Booking deleted successfully!");

    await loadBookings();
});

card.appendChild(deleteButton);

bookingList.appendChild(card);
    });
}


// Search by guest name or mobile
document.getElementById("searchBooking")
    .addEventListener("input", displayBookings);

// Filter by booking status
document.getElementById("statusFilter")
    .addEventListener("change", displayBookings);
