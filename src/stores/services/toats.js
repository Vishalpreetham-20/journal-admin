import Toastify from "toastify-js";
export const toastSuccess = (message) => {
    // Show the toast notification
    Toastify({
        text: '', // Set text to empty string as we'll use custom HTML content
        duration: 3000,
        newWindow: true,
        close: false, // Disable default close button
        stopOnFocus: true,
        onClick: function () { },
    }).showToast();
    const toastElement = document.querySelector('.toastify'); // Explicitly cast to HTMLElement
    // Check if the toastElement is not null
    if (toastElement) {
        // Create custom HTML content for the notification
        const customHTML = `
          <div id="success-notification-content" class="py-5 pl-5 pr-14 bg-white border border-slate-200/60 rounded-lg shadow-xl dark:bg-darkmode-600 dark:text-slate-300 dark:border-darkmode-600 flex">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check-circle stroke-1.5 w-4 h-4 text-success" style="margin-right: 4px;">
                <circle cx="12" cy="12" r="10"></circle>   
                <path d="M8 12l2 2 6-6"></path>
            </svg>

      
              <div class="ml-4 mr-4">
                  <div class="font-medium">Success!</div>
                  <div class="mt-1 text-slate-500">${message}</div>
              </div>
              <button class="toast-close" aria-label="Close">×</button>
          </div>
      `;
        // Append custom HTML content to the toast element
        toastElement.innerHTML = customHTML;
        // Add event listener to the close button
        const closeButton = toastElement.querySelector('.toast-close');
        if (closeButton) {
            closeButton.addEventListener('click', () => {
                toastElement.style.display = 'none'; // Hide the toast notification when close button is clicked
            });
        }
        // Add CSS to position the toast notification overlay
        toastElement.style.position = 'fixed';
        toastElement.style.top = '20px'; // Adjust as needed
        toastElement.style.right = '20px'; // Adjust as needed
        toastElement.style.zIndex = '9999'; // Ensure it's above other content
    }
};
export const toastFailed = (message) => {
    // Show the toast notification
    Toastify({
        text: '', // Set text to empty string as we'll use custom HTML content
        duration: 3000,
        newWindow: true,
        close: false, // Disable default close button
        stopOnFocus: true,
        onClick: function () { },
    }).showToast();
    const toastElement = document.querySelector('.toastify'); // Explicitly cast to HTMLElement
    // Check if the toastElement is not null
    if (toastElement) {
        // Create custom HTML content for the notification
        const customHTML = `
          <div id="failed-notification-content" class="py-5 pl-5 pr-14 bg-white border border-slate-200/60 rounded-lg shadow-xl dark:bg-darkmode-600 dark:text-slate-300 dark:border-darkmode-600 flex">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-xcircle stroke-1.5 w-5 h-5 text-danger">
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="15" y1="9" x2="9" y2="15"></line>
                  <line x1="9" y1="9" x2="15" y2="15"></line>
              </svg>
              <div class="ml-4 mr-4">
                  <div class="font-medium">Failed!</div>
                  <div class="mt-1 text-slate-500">${message}</div>
              </div>
              <button class="toast-close" aria-label="Close">×</button>
          </div>
      `;
        // Append custom HTML content to the toast element
        toastElement.innerHTML = customHTML;
        // Add event listener to the close button
        const closeButton = toastElement.querySelector('.toast-close');
        if (closeButton) {
            closeButton.addEventListener('click', () => {
                toastElement.style.display = 'none'; // Hide the toast notification when close button is clicked
            });
        }
        // Add CSS to position the toast notification overlay
        toastElement.style.position = 'fixed';
        toastElement.style.top = '20px'; // Adjust as needed
        toastElement.style.right = '20px'; // Adjust as needed
        toastElement.style.zIndex = '9999'; // Ensure it's above other content
    }
};
