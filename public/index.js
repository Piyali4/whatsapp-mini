// Client-side JavaScript for WhatsApp Mini

// Handle delete confirmation
document.addEventListener('DOMContentLoaded', function() {
    const deleteForms = document.querySelectorAll('.delete-form');
    
    deleteForms.forEach(function(form) {
        form.addEventListener('submit', function(event) {
            event.preventDefault();
            
            // Show custom confirmation popup
            showDeleteConfirmation(form);
        });
    });
});

function showDeleteConfirmation(form) {
    // Create modal overlay
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    
    // Create modal content
    const modal = document.createElement('div');
    modal.className = 'modal-content';
    
    modal.innerHTML = `
        <div class="modal-header">
            <h2>🗑️ Delete Message</h2>
        </div>
        <div class="modal-body">
            <p>Are you sure you want to delete this message permanently?</p>
            <p class="warning-text">This action cannot be undone!</p>
        </div>
        <div class="modal-footer">
            <button class="modal-btn cancel-modal-btn">❌ No, Cancel</button>
            <button class="modal-btn confirm-modal-btn">✅ Yes, Delete</button>
        </div>
    `;
    
    overlay.appendChild(modal);
    document.body.appendChild(overlay);
    
    // Add fade-in animation
    setTimeout(() => {
        overlay.classList.add('show');
    }, 10);
    
    // Handle Cancel button
    const cancelBtn = modal.querySelector('.cancel-modal-btn');
    cancelBtn.addEventListener('click', function() {
        closeModal(overlay);
    });
    
    // Handle Confirm button
    const confirmBtn = modal.querySelector('.confirm-modal-btn');
    confirmBtn.addEventListener('click', function() {
        closeModal(overlay);
        // Submit the form after closing modal
        setTimeout(() => {
            form.submit();
        }, 300);
    });
    
    // Close modal when clicking outside
    overlay.addEventListener('click', function(event) {
        if (event.target === overlay) {
            closeModal(overlay);
        }
    });
}

function closeModal(overlay) {
    overlay.classList.remove('show');
    setTimeout(() => {
        overlay.remove();
    }, 300);
}
