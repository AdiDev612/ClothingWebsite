// ============================================
// CLOTHING BRAND — Dashboard JavaScript
// ============================================

document.addEventListener('DOMContentLoaded', () => {

  // --- Role Simulation Logic ---
  const body = document.body;
  const roleSelect = document.getElementById('roleSimulate');

  // Function to apply role-based visibility
  function applyRole(role) {
    body.setAttribute('data-role', role);
    
    // Elements that require admin privileges
    const adminElements = document.querySelectorAll('.req-admin, .req-admin-view');
    
    adminElements.forEach(el => {
      if (role === 'staff') {
        el.style.display = 'none'; // Hide if staff
      } else {
        // Reset to default display (empty string lets CSS handle it, or we could explicitly set flex/block if needed)
        el.style.display = ''; 
      }
    });

    // Handle Admin-only sidebar links (like settings)
    const adminNavItems = document.querySelectorAll('.admin-only-item');
    adminNavItems.forEach(item => {
      if (role === 'staff') {
         item.style.display = 'none';
      } else {
         item.style.display = 'flex';
      }
    });
  }

  if (roleSelect) {
    // Initial run
    applyRole(roleSelect.value);

    // On change
    roleSelect.addEventListener('change', (e) => {
      applyRole(e.target.value);
    });
  }

  // --- Sidebar & Mobile Menu ---
  const sidebar = document.getElementById('dashboardSidebar');
  const hamburger = document.getElementById('dashboardHamburger');
  const sidebarClose = document.getElementById('sidebarClose');

  if (hamburger && sidebar) {
    hamburger.addEventListener('click', () => {
      sidebar.classList.add('open');
    });
  }

  if (sidebarClose && sidebar) {
    sidebarClose.addEventListener('click', () => {
      sidebar.classList.remove('open');
    });
  }

  // --- Tab/View Switching Logic ---
  const navItems = document.querySelectorAll('.dashboard-nav-item[data-target]');
  const views = document.querySelectorAll('.dashboard-view');

  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      
      // Remove active from all tabs
      navItems.forEach(nav => nav.classList.remove('active'));
      // Add active to clicked tab
      item.classList.add('active');

      const targetId = item.getAttribute('data-target');
      
      // Hide all views
      views.forEach(view => {
        view.classList.remove('active');
        view.style.display = 'none';
      });

      // Show target view
      const targetView = document.getElementById(`view-${targetId}`);
      if (targetView) {
        targetView.classList.add('active');
        targetView.style.display = 'block';
      }

      // Close sidebar on mobile after clicking a link
      if (window.innerWidth <= 992) {
        sidebar.classList.remove('open');
      }
    });
  });

  // Ensure only the active view is shown on load
  views.forEach(view => {
    if (!view.classList.contains('active')) {
       view.style.display = 'none';
    }
  });


  // --- Upload Product Form Toggle ---
  const btnUploadProduct = document.getElementById('btnUploadProduct');
  const btnCancelUpload = document.getElementById('btnCancelUpload');
  const uploadProductPanel = document.getElementById('uploadProductPanel');

  if (btnUploadProduct && uploadProductPanel) {
    btnUploadProduct.addEventListener('click', () => {
      uploadProductPanel.style.display = 'block';
      btnUploadProduct.style.display = 'none';
    });
  }

  if (btnCancelUpload && uploadProductPanel) {
    btnCancelUpload.addEventListener('click', (e) => {
      e.preventDefault();
      uploadProductPanel.style.display = 'none';
      btnUploadProduct.style.display = 'inline-block';
    });
  }

  // --- Order Details Modal Logic ---
  const orderDetailsModal = document.getElementById('orderDetailsModalOverlay');
  const viewOrderBtns = document.querySelectorAll('.view-order-btn');

  // Open modal
  viewOrderBtns.forEach(btn => {
     btn.addEventListener('click', () => {
        if(orderDetailsModal) orderDetailsModal.style.display = 'flex';
     });
  });

  // Global function to close modal (since it's called from inline HTML)
  window.closeOrderModal = function() {
     if(orderDetailsModal) orderDetailsModal.style.display = 'none';
  }

  // Close modal if clicked outside the white box
  if(orderDetailsModal) {
      orderDetailsModal.addEventListener('click', (e) => {
         if (e.target === orderDetailsModal) {
            window.closeOrderModal();
         }
      });
  }

  // --- Bulk Actions Logic ---
  const selectAllCheckbox = document.getElementById('selectAllOrders');
  const orderCheckboxes = document.querySelectorAll('.order-checkbox');
  const bulkActionsBar = document.getElementById('bulkActionsBar');

  // Global function for inline checkbox onchange
  window.toggleBulkActions = function() {
      if(!bulkActionsBar) return;

      // Handle "Select All" click manually if needed, but HTML already triggers this on change
      let checkedCount = 0;
      orderCheckboxes.forEach(cb => {
          if(cb.checked) checkedCount++;
      });

      // Show bar if at least 1 is checked
      if(checkedCount > 0) {
          bulkActionsBar.style.display = 'flex';
          bulkActionsBar.querySelector('span').textContent = `${checkedCount} Orders Selected`;
      } else {
          bulkActionsBar.style.display = 'none';
      }
  }

  if(selectAllCheckbox) {
      selectAllCheckbox.addEventListener('change', (e) => {
          const isChecked = e.target.checked;
          orderCheckboxes.forEach(cb => {
              cb.checked = isChecked;
          });
          window.toggleBulkActions();
      });
  }

});
