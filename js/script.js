document.getElementById("addBtn").addEventListener("click", function () {
  document.getElementById("add").style.display = "block";
});

function addContact() {
  document.getElementById("add").classList.remove("d-none");
  document.getElementById("overlay").style.display = "block";
}

function closeAdd() {
  document.getElementById("add").classList.add("d-none");
  document.getElementById("overlay").style.display = "none";
}

// CRUDS
var contactsArr = [];

var fullNameInput = document.getElementById("fullNameInput");
var phoneNumberInput = document.getElementById("phoneNumberInput");
var emailAddressInput = document.getElementById("emailAddressInput");
var addressInput = document.getElementById("addressInput");
var groupInput = document.getElementById("groupInput");
var notesInput = document.getElementById("notesInput");
var favoriteInput = document.getElementById("favoriteInput");
var emergencyInput = document.getElementById("emergencyInput");
var searchInput = document.getElementById("searchInput");

var contactsArr = JSON.parse(localStorage.getItem("contacts")) ?? [];
displayContacts();

function saveContact() {
  var contact = {
    fullName: fullNameInput.value,
    phoneNumber: phoneNumberInput.value,
    emailAddress: emailAddressInput.value,
    address: addressInput.value,
    group: groupInput.value,
    notes: notesInput.value,
    emergency: emergencyInput.checked,
    favorite: favoriteInput.checked,
  };

  var errors = validateConductData(
    contact.fullName,
    contact.phoneNumber,
    contact.emailAddress,
    contact.address
  );

  var alerts = document.querySelectorAll(".alert");
  var inputs = document.querySelectorAll("input");

  if (
    !errors.fullName &&
    !errors.phoneNumber &&
    !errors.emailAddress &&
    !errors.address
  ) {
    for (var i = 0; i < inputs.length; i++) {
      inputs[i].classList.remove("is-invalid");
      inputs[i].classList.add("is-valid");
    }
    contactsArr.push(contact);
    localStorage.setItem("contacts", JSON.stringify(contactsArr));
    displayContacts();
    closeAdd();
    resetForm();
  } else {
    if (errors.fullName) {
      alerts[0].classList.remove("d-none");
      inputs[1].classList.add("is-invalid");
    }
    if (errors.phoneNumber) {
      alerts[1].classList.remove("d-none");
      inputs[2].classList.add("is-invalid");
    }
    if (errors.emailAddress) {
      alerts[2].classList.remove("d-none");
      inputs[3].classList.add("is-invalid");
    }
    if (errors.address) {
      alerts[3].classList.remove("d-none");
      inputs[4].classList.add("is-invalid");
    }
  }
}

function displayContacts() {
  // Main (1)
  document.getElementById("main-1").innerHTML = "";
  document.getElementById("main-1").innerHTML = `
  <div class="row">
   <div class="col-6 col-md-4 mb-2">
      <div class="rounded-4 d-flex align-items-center bg-white p-3 shadow-drop-bottom-hover">
      <div class="bg-primary text-white p-3 rounded-3 w-fit h-fit me-2 shadow-drop-bottom">
        <i class="fa-solid fa-users"></i>
      </div>
      <div>
        <p class="text-uppercase my-0 small-font text-dark-emphasis">total</p>
        <p class="fs-3 my-0 fw-bold">${contactsArr.length}</p>
      </div>
    </div>
  </div>
  <div class="col-6 col-md-4">
      <div class="rounded-4 d-flex align-items-center bg-white p-3 shadow-drop-bottom-hover">
      <div class="bg-warning text-white p-3 rounded-3 w-fit h-fit me-2 shadow-drop-bottom">
        <i class="fa-solid fa-star"></i>
      </div>
      <div>
        <p class="text-uppercase my-0 small-font text-dark-emphasis">favorites</p>
        <p class="fs-3 my-0 fw-bold">${
          contactsArr.filter((c) => c.favorite === true).length
        }</p>
      </div>
    </div>
  </div>
  <div class="col-6 col-md-4">
      <div class="rounded-4 d-flex align-items-center bg-white p-3 shadow-drop-bottom-hover">
      <div class="bg-danger text-white p-3 rounded-3 w-fit h-fit me-2 shadow-drop-bottom">
        <i class="fa-solid fa-heartbeat"></i>
      </div>
      <div>
        <p class="text-uppercase my-0 small-font text-dark-emphasis">emergency</p>
        <p class="fs-3 my-0 fw-bold">${
          contactsArr.filter((c) => c.emergency === true).length
        }</p>
      </div>
    </div>
  </div>
  </div>
  `;

  // Main (2) Left
  document.getElementById("main-2-left").innerHTML = "";
  document.getElementById(
    "main-2-left"
  ).innerHTML = `<h2 class="fw-bold">All Contacts</h2>
     <p class="small-font text-dark-emphasis">
       Manage and organize your ${contactsArr.length} contacts
     </p>
     <input          
       type="search"
       name="search"
       id="searchInput"
       placeholder="Search by name, phone, or email..."
      class="w-100 p-2 rounded-3 mb-2"
       onkeyup="displayContacts()"
     />`;

  var searchTerm = searchInput ? searchInput.value : "";
  if (contactsArr.length == 0) {
    document.getElementById(
      "main-2-left"
    ).innerHTML += `<div class="text-center mt-5 pt-5">
      <div class="p-4 bg-dark-subtle w-fit rounded-3 m-auto fs-3 mb-2">
        <i class="fa-solid fa-address-book text-dark-emphasis"></i>
      </div>
      <p class="text-dark fw-medium mb-0">No contacts found</p>
      <p class="text-dark-emphasis">Click "Add Contact" to get started</p>
    </div>`;
  } else {
    for (var i = 0; i < contactsArr.length; i++) {
      if (
        contactsArr[i].fullName
          .toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        contactsArr[i].phoneNumber
          .toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        contactsArr[i].emailAddress
          .toLowerCase()
          .includes(searchTerm.toLowerCase())
      ) {
        document.getElementById("main-2-left").innerHTML += `
          <div class="contact-item w-49 d-inline-block me-1 position-relative">
            ${
              contactsArr[i].favorite
                ? `<div class= "star-icon position-absolute circle-rounded text-white bg-warning w-fit">
                  <i class="fa-solid fa-star"></i>
                </div>`
                : `<div class="star-icon position-absolute circle-rounded text-white bg-warning w-fit d-none">
                  <i class="fa-solid fa-star"></i>
                </div>`
            }
            ${
              contactsArr[i].emergency
                ? `<div class="heart-icon position-absolute circle-rounded text-white bg-danger w-fit">
                  <i class="fa-solid fa-heart-pulse"></i>
                </div>
                <div class="emergency-icon position-absolute rounded-4 text-danger bg-danger-subtle w-fit p-1 fw-medium small-font">
                  <i class="fa-solid fa-heart-pulse"></i> Emergency
                </div>`
                : `<div class="heart-icon position-absolute circle-rounded text-white bg-danger w-fit d-none">
                    <i class="fa-solid fa-heart-pulse"></i>
                    </div>
                    <div class="emergency-icon position-absolute rounded-4 text-danger bg-danger-subtle w-fit p-1 fw-medium small-font d-none">
                      <i class="fa-solid fa-heart-pulse"></i> Emergency
                    </div>`
            }
            <div class="mb-3">
              <div class="bg-white p-4 rounded-3 text-dark-emphasis">
                <div class="d-flex align-items-center">
                  <div
                  class="bg-primary h-fit px-3 py-2 fs-5 text-white fw-bold me-2 rounded-3"
                >
                <p class="mb-0 text-uppercase">${
                  contactsArr[i].fullName[0] +
                  contactsArr[i].fullName[
                    contactsArr[i].fullName.indexOf(" ") + 1
                  ]
                }</p>
              </div>
            <div>
              <p class="mb-0 me-3 text-black fw-bold">
                ${contactsArr[i].fullName}
              </p>
              <div class="d-flex mb-0 align-items-center">
                <div
                  class="text-primary bg-primary-subtle h-fit small-font p-1 rounded-3 me-1"
                >
                  <i class="fa-solid fa-phone"></i>
                </div>
                ${contactsArr[i].phoneNumber}
              </div>
            </div>
          </div>
          <div class="d-flex align-items-center my-2">
            <div
              class="bg-violet text-white w-fit h-fit p-2 me-2 rounded-3 small-font"
            >
              <i class="fa-solid fa-envelope"></i>
            </div>
            ${contactsArr[i].emailAddress}
          </div>
          <div class="d-flex align-items-center">
            <div
              class="bg-success-subtle text-success w-fit h-fit p-2 me-2 rounded-3 small-font"
            >
              <i class="fa-solid fa-location-dot"></i>
            </div>
            ${contactsArr[i].address}
          </div>
          <div
            class="bg-primary-subtle text-primary rounded-3 w-fit p-1 my-2 small-font fw-medium"
          >
            ${contactsArr[i].group}
          </div>
          ${
            contactsArr[i].notes !== ""
              ? `<div class="rounded-3 bg-dark-subtle p-2">
              Note: ${contactsArr[i].notes}
            </div>`
              : ""
          }
          <hr />
          <div class="d-flex justify-content-between align-items-center">
            <div class="d-flex align-items-center">
              <div class="p-1 rounded-3 me-1 btn btn-outline-success">
                <i class="fa-solid fa-phone"></i>
              </div>
              <div class="email-button bg-violet text-white h-fit p-1 rounded-3 btn btn-outline-light">
                <i class="fa-solid fa-envelope"></i>
              </div>
            </div>
            <div class="d-flex align-items-center">
              <div
                class="p-1 rounded-3 me-1 btn btn-outline-warning"
                onclick="favorite(${i})"
              >
                <i class="fa-solid fa-star"></i>
              </div>
              <div
                class="p-1 rounded-3 me-1 btn btn-outline-danger"
                onclick="emergency(${i})"
              >
                <i class="fa-regular fa-heart"></i>
              </div>
              <div class="p-1 rounded-3 me-1 btn btn-outline-primary" onclick="updateContact(${i})">
                <i class="fa-solid fa-pen"></i>
              </div>
              <div
                class="p-1 rounded-3 btn btn-outline-danger"
                onclick="deleteContact(${i})"
              >
                <i class="fa-solid fa-trash-can"></i>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
      `;
      }
    }
  }

  // Main (2) Right
  document.getElementById("main-2-right").innerHTML = "";
  document.getElementById("main-2-right").innerHTML = `<div>
      <div class="bg-warning-subtle rounded-top-3 d-flex p-3">
        <div class="bg-warning text-white p-3 w-fit h-fit me-2 rounded-3">
          <i class="fa-solid fa-star"></i>
        </div>
        <div>
          <p class="my-0 fw-bold">Favorites</p>
          <p class="small-font text-dark-emphasis">Quick access to starred contacts</p>
        </div>
      </div>
    </div>
    `;

  if (contactsArr.filter((c) => c.favorite === true).length == 0) {
    document.getElementById(
      "main-2-right"
    ).innerHTML += `<div class="bg-white px-3 py-5 text-center rounded-bottom-3">
      <p class="text-dark-emphasis">No favorites yet</p>
    </div>`;
  } else {
    for (var i = 0; i < contactsArr.length; i++) {
      if (contactsArr[i].favorite) {
        document.getElementById(
          "main-2-right"
        ).innerHTML += `<div class="d-flex justify-content-between align-items-center p-3 bg-white">
        <div class="d-flex">
          <div class="bg-primary h-fit px-3 py-2 fs-5 text-white fw-bold me-2 rounded-3">
            <p class="mb-0 text-uppercase">${
              contactsArr[i].fullName[0] +
              contactsArr[i].fullName[contactsArr[i].fullName.indexOf(" ") + 1]
            }</p>
          </div>
          <div>
            <p class="mb-0 me-3 text-black fw-bold">${
              contactsArr[i].fullName
            }</p>
            <p class="text-dark-emphasis mb-0 small-font">${
              contactsArr[i].phoneNumber
            }</p>
          </div>
        </div>
        <div class="bg-success-subtle text-success rounded-3 p-1 h-fit">
          <i class="fa-solid fa-phone"></i>
        </div>
      </div>`;
      }
    }
  }

  document.getElementById("main-2-right").innerHTML += `<div>
      <div class="bg-danger-subtle rounded-top-3 d-flex p-3 mt-3">
        <div class="bg-danger text-white p-3 w-fit h-fit me-2 rounded-3">
          <i class="fa-solid fa-heartbeat"></i>
        </div>
        <div>
          <p class="my-0 fw-bold">Emergency</p>
          <p class="small-font text-dark-emphasis">Important contacts for urgent calls</p>
        </div>
      </div>
    </div>
    `;

  if (contactsArr.filter((c) => c.emergency === true).length == 0) {
    document.getElementById(
      "main-2-right"
    ).innerHTML += `<div class="bg-white px-3 py-5 text-center rounded-bottom-3">
      <p class="text-dark-emphasis">No emergency contacts</p>
    </div>`;
  } else {
    for (var i = 0; i < contactsArr.length; i++) {
      if (contactsArr[i].emergency) {
        document.getElementById(
          "main-2-right"
        ).innerHTML += `<div class="d-flex justify-content-between align-items-center p-3 bg-white">
        <div class="d-flex">
          <div class="bg-primary h-fit px-3 py-2 fs-5 text-white fw-bold me-2 rounded-3">
            <p class="mb-0 text-uppercase">${
              contactsArr[i].fullName[0] +
              contactsArr[i].fullName[contactsArr[i].fullName.indexOf(" ") + 1]
            }</p>
          </div>
          <div>
            <p class="mb-0 me-3 text-black fw-bold">${
              contactsArr[i].fullName
            }</p>
            <p class="text-dark-emphasis mb-0 small-font">${
              contactsArr[i].phoneNumber
            }</p>
          </div>
        </div>
        <div class="bg-success-subtle text-success rounded-3 p-1 h-fit">
          <i class="fa-solid fa-phone"></i>
        </div>
      </div>`;
      }
    }
  }
}

var currentIndex = -1;

function updateContact(contactIndex) {
  currentIndex = contactIndex;

  fullNameInput.value = contactsArr[contactIndex].fullName;
  phoneNumberInput.value = contactsArr[contactIndex].phoneNumber;
  emailAddressInput.value = contactsArr[contactIndex].emailAddress;
  addressInput.value = contactsArr[contactIndex].address;
  groupInput.value = contactsArr[contactIndex].group;
  notesInput.value = contactsArr[contactIndex].notes;
  favoriteInput.value = contactsArr[contactIndex].favorite;
  emergencyInput.value = contactsArr[contactIndex].emergency;

  addContact();

  document.getElementById("saveBtn").classList.add("d-none");
  document.getElementById("updateBtn").classList.remove("d-none");
}

function saveUpdate() {
  contactsArr[currentIndex].fullName = fullNameInput.value;
  contactsArr[currentIndex].phoneNumber = phoneNumberInput.value;
  contactsArr[currentIndex].emailAddress = emailAddressInput.value;
  contactsArr[currentIndex].address = addressInput.value;
  contactsArr[currentIndex].group = groupInput.value;
  contactsArr[currentIndex].notes = notesInput.value;
  contactsArr[currentIndex].favorite = favoriteInput.value;
  contactsArr[currentIndex].emergency = emergencyInput.value;

  localStorage.setItem("contacts", JSON.stringify(contactsArr));
  displayContacts();
  resetForm();
}

function deleteContact(contactIndex) {
  contactsArr.splice(contactIndex, 1);
  localStorage.setItem("contacts", JSON.stringify(contactsArr));
  displayContacts();
}

function resetForm() {
  fullNameInput.value = "";
  phoneNumberInput.value = "";
  emailAddressInput.value = "";
  addressInput.value = "";
  groupInput.value = "";
  notesInput.value = "";
  favoriteInput.value = "";
  emergencyInput.value = "";
}

function favorite(contactIndex) {
  contactsArr[contactIndex].favorite = !contactsArr[contactIndex].favorite;
  localStorage.setItem("contacts", JSON.stringify(contactsArr));
  displayContacts();
}

function emergency(contactIndex) {
  contactsArr[contactIndex].emergency = !contactsArr[contactIndex].emergency;
  localStorage.setItem("contacts", JSON.stringify(contactsArr));
  displayContacts();
}

function validateConductData(fullName, phoneNumber, emailAddress, address) {
  // var fullNameRegExp = /^[a-zA-Z\s]{3,}$/;
  // var phoneNumberRegExp = /^01[0125][0-9]{8}$/;
  // var emailAddressRegExp = /^[\w]+(\.[\w]+)?@[\w]+\.[a-zA-Z]{2,5}$/;
  // var addressRegExp = /\w{3,}/;

  var fullNameRegExp = /^[a-zA-z\s]{3,}$/gm;
  var phoneNumberRegExp = /^01[0125][0-9]{8}$/gm;
  var emailAddressRegExp = /^[\w]+(\.[\w]+)?@[\w]+\.[a-zA-z]{2,5}$/gm;
  var addressRegExp = /\w{3,}/gm;

  var errors = {};

  if (!fullNameRegExp.test(fullName)) {
    errors.fullName = "Enter a valid full name";
  }
  if (!phoneNumberRegExp.test(phoneNumber)) {
    errors.phoneNumber = "Enter a valid phone number";
  }
  if (!emailAddressRegExp.test(emailAddress)) {
    errors.emailAddress = "Enter a valid email address";
  }
  if (!addressRegExp.test(address)) {
    errors.address = "Enter a valid address";
  }

  return errors;
}
