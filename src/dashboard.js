import "./style.css";
import "@fortawesome/fontawesome-free/css/all.min.css"

// Action buttons
const buttons = document.querySelectorAll(".btn");
const accountDetailsContent = document.getElementById("account-details-content");
const planDetailsContent = document.getElementById("plan-details-content");
const billingDetailsContent = document.getElementById("billing-details-content");
const paymentDetailsContent = document.getElementById("payment-details-content");

// action buttons click funcitionality
buttons.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    buttons.forEach((b) => b.classList.remove("active-btn"));

    // Popup hide functionality Actions button mobile popup hidden
    if (sidebar.classList.contains("scale-100")) {
      sidebar.classList.add("scale-0");
      sidebar.classList.remove("scale-100");
      overlay.classList.add("hidden");
    }

    // All Content divs are hidden
    accountDetailsContent.classList.add('hidden');
    planDetailsContent.classList.add('hidden');
    billingDetailsContent.classList.add('hidden');
    paymentDetailsContent.classList.add('hidden');

    if (btn.classList.contains("account-details")) {
      // loadAccountDetails();
      accountDetailsContent.classList.add('block');
      accountDetailsContent.classList.remove('hidden');
    } else if (btn.classList.contains("plan-details")) {
      // loadPlanDetails();
      planDetailsContent.classList.add('block');
      planDetailsContent.classList.remove('hidden');
    } else if (btn.classList.contains("billing-information")) {
      // loadBillingInformation();
      billingDetailsContent.classList.add('block');
      billingDetailsContent.classList.remove('hidden');
    } else if (btn.classList.contains("manage-payment-method")) {
      // loadManagePaymentMethod();
      paymentDetailsContent.classList.add('block');
      paymentDetailsContent.classList.remove('hidden');
    }

    btn.classList.add("active-btn");
  });
});



// Action button Popup
const menuBtn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");

// Action button functionality

menuBtn.addEventListener("click", (e) => {
  e.stopPropagation();

  sidebar.classList.remove("scale-0");
  sidebar.classList.add("scale-100");
  overlay.classList.toggle("hidden");
});

overlay.addEventListener("click", (e) => {
  e.stopPropagation();

  sidebar.classList.add("scale-0");
  sidebar.classList.remove("scale-100");
  overlay.classList.add("hidden");
});

// Chnage Password button popup
const changePassword = document.getElementById("change-password");
const changePasswordPopup = document.getElementById("change-password-popup");
const popupOverlay = document.getElementById("popup-overlay");
const crossBtn = document.getElementById("cross-btn");

popupOverlay.addEventListener('click', (e) => {
  e.stopPropagation();
});

// Change Password Popup functionality
changePassword.addEventListener("click", (e) => {
  e.stopPropagation();
  
  changePasswordPopup.classList.toggle("scale-0");
  popupOverlay.classList.toggle("hidden");
});

crossBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  
  changePasswordPopup.classList.toggle("scale-0");
  popupOverlay.classList.toggle("hidden");
});

// uninstall popup 
const uninstallBtn = document.getElementById("uninstall-btn");
const uninstallPopup = document.getElementById("uninstall-popup");
const hideUninstallPopup = document.getElementById("hide-uninstall-popup");


// Uninstall Popup functionality

uninstallBtn.addEventListener('click', (e) => {
  e.stopPropagation();

  uninstallPopup.classList.toggle('scale-0');
  popupOverlay.classList.toggle("hidden");
});

hideUninstallPopup.addEventListener('click', (e) => {
  e.stopPropagation();

  uninstallPopup.classList.toggle('scale-0');
  popupOverlay.classList.toggle("hidden");
});

// Add or Edit Payment Method
const addPaymentBtn = document.getElementById("add-payment-method");
const editPaymentBtn = document.getElementById("edit-payment-method");
const paymentCardPopup = document.getElementById("payment-card-popup");
const hidePaymentCardPopup = document.getElementById("hide-payment-card-popup");

addPaymentBtn.addEventListener('click', (e) => {
  e.stopPropagation();

  paymentCardPopup.classList.toggle('scale-0');
  popupOverlay.classList.toggle('hidden');
});
editPaymentBtn.addEventListener('click', (e) => {
  e.stopPropagation();

  paymentCardPopup.classList.toggle('scale-0');
  popupOverlay.classList.toggle('hidden');
});

hidePaymentCardPopup.addEventListener('click', (e) => {
  e.stopPropagation();

  paymentCardPopup.classList.toggle('scale-0');
  popupOverlay.classList.toggle('hidden');

});


// Remove Payment Information Popup functionality
const removeBtn = document.getElementById("remove-payment-method");
const removePaymentInformationPopup = document.getElementById("remove-payment-popup");
const hideRemovePaymentInformationPopup = document.getElementById("hide-remove-payment-popup");

removeBtn.addEventListener('click', (e) => {
  e.stopPropagation();

  removePaymentInformationPopup.classList.toggle('scale-0');
  popupOverlay.classList.toggle('hidden');
});

hideRemovePaymentInformationPopup.addEventListener('click', (e) => {
  e.stopPropagation();
  
  removePaymentInformationPopup.classList.toggle('scale-0');
  popupOverlay.classList.toggle('hidden');
});


// Oder Summary Popup

const orderList = document.getElementById("order-list");
const orderSummary = document.getElementById("order-summary");
const backBtn = document.getElementById("back-btn");
const showOderSummaryBtns = document.querySelectorAll('.show-order-summary');

showOderSummaryBtns.forEach((showOderSummaryBtn) => {
  showOderSummaryBtn.addEventListener("click", (e) => {
    e.stopPropagation();

    orderSummary.classList.toggle('hidden');
    orderList.classList.toggle('hidden');
  });
});

backBtn.addEventListener('click', (e) => {
  e.stopPropagation();

  orderSummary.classList.toggle('hidden');
  orderList.classList.toggle('hidden');
});

// Print button functionality

const printBtn = document.getElementById("print-btn");

printBtn.addEventListener('click', (e) => {
  window.print();
});