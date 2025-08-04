/**
 * macOS Sequoia Theme - JavaScript Interactive Components
 * Provides animations, interactions, and theme switching functionality
 */

class SequoiaTheme {
  constructor() {
    this.currentTheme = this.getStoredTheme() || 'light';
    this.init();
  }

  init() {
    this.applyTheme(this.currentTheme);
    this.initializeComponents();
    this.bindEvents();
  }

  // Theme Management
  getStoredTheme() {
    return localStorage.getItem('sequoia-theme');
  }

  setStoredTheme(theme) {
    localStorage.setItem('sequoia-theme', theme);
  }

  applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    this.currentTheme = theme;
    this.setStoredTheme(theme);
    
    // Dispatch custom event for theme change
    document.dispatchEvent(new CustomEvent('sequoia-theme-changed', {
      detail: { theme }
    }));
  }

  toggleTheme() {
    const newTheme = this.currentTheme === 'light' ? 'dark' : 'light';
    this.applyTheme(newTheme);
  }

  // Component Initialization
  initializeComponents() {
    this.initModals();
    this.initDropdowns();
    this.initTabs();
    this.initTooltips();
    this.initPopovers();
    this.initSliders();
  }

  bindEvents() {
    // Theme toggle buttons
    document.addEventListener('click', (e) => {
      if (e.target.matches('[data-sequoia-theme-toggle]')) {
        this.toggleTheme();
      }
    });

    // Button loading states
    document.addEventListener('click', (e) => {
      if (e.target.matches('.sequoia-btn[data-loading]')) {
        e.target.classList.add('sequoia-btn-loading');
        const duration = parseInt(e.target.dataset.loading) || 2000;
        
        setTimeout(() => {
          e.target.classList.remove('sequoia-btn-loading');
        }, duration);
      }
    });

    // Escape key handling
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        this.closeModals();
        this.closeDropdowns();
      }
    });

    // Click outside handling
    document.addEventListener('click', (e) => {
      this.handleClickOutside(e);
    });
  }

  // Modal Management
  initModals() {
    document.addEventListener('click', (e) => {
      if (e.target.matches('[data-sequoia-modal]')) {
        e.preventDefault();
        const modalId = e.target.getAttribute('data-sequoia-modal');
        this.openModal(modalId);
      }

      if (e.target.matches('.sequoia-modal-close, .sequoia-modal-backdrop')) {
        this.closeModal(e.target.closest('.sequoia-modal'));
      }
    });
  }

  openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;

    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
    
    // Focus management
    const focusableElements = modal.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    if (focusableElements.length > 0) {
      focusableElements[0].focus();
    }

    // Animation
    requestAnimationFrame(() => {
      modal.style.opacity = '1';
    });
  }

  closeModal(modal) {
    if (!modal) return;

    modal.classList.remove('show');
    document.body.style.overflow = '';
    
    setTimeout(() => {
      modal.style.opacity = '';
    }, 300);
  }

  closeModals() {
    document.querySelectorAll('.sequoia-modal.show').forEach(modal => {
      this.closeModal(modal);
    });
  }

  // Dropdown Management
  initDropdowns() {
    document.addEventListener('click', (e) => {
      if (e.target.matches('[data-sequoia-dropdown]')) {
        e.preventDefault();
        e.stopPropagation();
        const dropdown = e.target.closest('.sequoia-dropdown');
        this.toggleDropdown(dropdown);
      }
    });
  }

  toggleDropdown(dropdown) {
    const isOpen = dropdown.classList.contains('show');
    
    // Close all other dropdowns
    this.closeDropdowns();
    
    if (!isOpen) {
      dropdown.classList.add('show');
      this.positionDropdown(dropdown);
    }
  }

  positionDropdown(dropdown) {
    const menu = dropdown.querySelector('.sequoia-dropdown-menu');
    const rect = dropdown.getBoundingClientRect();
    const menuRect = menu.getBoundingClientRect();
    
    // Check if dropdown would go off screen
    if (rect.bottom + menuRect.height > window.innerHeight) {
      menu.style.top = 'auto';
      menu.style.bottom = '100%';
    }
  }

  closeDropdowns() {
    document.querySelectorAll('.sequoia-dropdown.show').forEach(dropdown => {
      dropdown.classList.remove('show');
    });
  }

  handleClickOutside(e) {
    // Close dropdowns when clicking outside
    if (!e.target.closest('.sequoia-dropdown')) {
      this.closeDropdowns();
    }
  }

  // Tab Management
  initTabs() {
    document.addEventListener('click', (e) => {
      if (e.target.matches('.sequoia-tab-link')) {
        e.preventDefault();
        this.switchTab(e.target);
      }
    });
  }

  switchTab(tabLink) {
    const tabContainer = tabLink.closest('.sequoia-tabs');
    const targetId = tabLink.getAttribute('href').substring(1);
    const targetPanel = document.getElementById(targetId);

    if (!targetPanel) return;

    // Update active tab
    tabContainer.querySelectorAll('.sequoia-tab-link').forEach(link => {
      link.classList.remove('active');
    });
    tabLink.classList.add('active');

    // Update active panel
    const panelContainer = targetPanel.parentElement;
    panelContainer.querySelectorAll('.sequoia-tab-panel').forEach(panel => {
      panel.classList.remove('active');
    });
    targetPanel.classList.add('active');
  }

  // Tooltip Management
  initTooltips() {
    document.addEventListener('mouseenter', (e) => {
      if (e.target.hasAttribute('data-sequoia-tooltip')) {
        this.showTooltip(e.target);
      }
    });

    document.addEventListener('mouseleave', (e) => {
      if (e.target.hasAttribute('data-sequoia-tooltip')) {
        this.hideTooltip(e.target);
      }
    });
  }

  showTooltip(element) {
    const text = element.getAttribute('data-sequoia-tooltip');
    const position = element.getAttribute('data-tooltip-position') || 'top';
    
    const tooltip = document.createElement('div');
    tooltip.className = `sequoia-tooltip ${position}`;
    tooltip.textContent = text;
    tooltip.id = 'sequoia-active-tooltip';
    
    document.body.appendChild(tooltip);
    
    this.positionTooltip(element, tooltip, position);
    
    requestAnimationFrame(() => {
      tooltip.classList.add('show');
    });
  }

  hideTooltip(element) {
    const tooltip = document.getElementById('sequoia-active-tooltip');
    if (tooltip) {
      tooltip.classList.remove('show');
      setTimeout(() => {
        if (tooltip.parentNode) {
          tooltip.parentNode.removeChild(tooltip);
        }
      }, 150);
    }
  }

  positionTooltip(element, tooltip, position) {
    const rect = element.getBoundingClientRect();
    const tooltipRect = tooltip.getBoundingClientRect();
    
    let top, left;
    
    switch (position) {
      case 'top':
        top = rect.top - tooltipRect.height - 8;
        left = rect.left + (rect.width - tooltipRect.width) / 2;
        break;
      case 'bottom':
        top = rect.bottom + 8;
        left = rect.left + (rect.width - tooltipRect.width) / 2;
        break;
      case 'left':
        top = rect.top + (rect.height - tooltipRect.height) / 2;
        left = rect.left - tooltipRect.width - 8;
        break;
      case 'right':
        top = rect.top + (rect.height - tooltipRect.height) / 2;
        left = rect.right + 8;
        break;
      default:
        top = rect.top - tooltipRect.height - 8;
        left = rect.left + (rect.width - tooltipRect.width) / 2;
    }
    
    tooltip.style.top = `${top + window.scrollY}px`;
    tooltip.style.left = `${left + window.scrollX}px`;
  }

  // Popover Management
  initPopovers() {
    document.addEventListener('click', (e) => {
      if (e.target.matches('[data-sequoia-popover]')) {
        e.preventDefault();
        e.stopPropagation();
        this.togglePopover(e.target);
      }
    });
  }

  togglePopover(trigger) {
    const popoverId = trigger.getAttribute('data-sequoia-popover');
    const popover = document.getElementById(popoverId);
    
    if (!popover) return;
    
    const isVisible = popover.style.display === 'block';
    
    // Hide all other popovers
    document.querySelectorAll('.sequoia-popover').forEach(p => {
      p.style.display = 'none';
    });
    
    if (!isVisible) {
      popover.style.display = 'block';
      this.positionPopover(trigger, popover);
    }
  }

  positionPopover(trigger, popover) {
    const triggerRect = trigger.getBoundingClientRect();
    const popoverRect = popover.getBoundingClientRect();
    
    let top = triggerRect.bottom + 8;
    let left = triggerRect.left;
    
    // Adjust if popover would go off screen
    if (left + popoverRect.width > window.innerWidth) {
      left = window.innerWidth - popoverRect.width - 16;
    }
    
    if (top + popoverRect.height > window.innerHeight) {
      top = triggerRect.top - popoverRect.height - 8;
    }
    
    popover.style.top = `${top + window.scrollY}px`;
    popover.style.left = `${left + window.scrollX}px`;
  }

  // Slider/Range Management
  initSliders() {
    document.querySelectorAll('.sequoia-range').forEach(slider => {
      this.setupSlider(slider);
    });
  }

  setupSlider(slider) {
    const updateSlider = () => {
      const value = slider.value;
      const min = slider.min || 0;
      const max = slider.max || 100;
      const percentage = ((value - min) / (max - min)) * 100;
      
      slider.style.background = `linear-gradient(to right, var(--primary) 0%, var(--primary) ${percentage}%, var(--gray-200) ${percentage}%, var(--gray-200) 100%)`;
    };
    
    slider.addEventListener('input', updateSlider);
    updateSlider(); // Initial update
  }

  // Progress Bar Animation
  animateProgressBar(progressBar, targetValue, duration = 1000) {
    const startValue = parseInt(progressBar.style.width) || 0;
    const startTime = performance.now();
    
    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      const currentValue = startValue + (targetValue - startValue) * this.easeOutCubic(progress);
      progressBar.style.width = `${currentValue}%`;
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }

  // Easing function
  easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  // Notification System
  showNotification(message, type = 'info', duration = 5000) {
    const notification = document.createElement('div');
    notification.className = `sequoia-alert sequoia-alert-${type}`;
    notification.innerHTML = `
      <div class="sequoia-alert-content">
        <div class="sequoia-alert-message">${message}</div>
      </div>
    `;
    
    // Position notification
    notification.style.position = 'fixed';
    notification.style.top = '20px';
    notification.style.right = '20px';
    notification.style.zIndex = '9999';
    notification.style.maxWidth = '400px';
    notification.style.opacity = '0';
    notification.style.transform = 'translateX(100%)';
    notification.style.transition = 'all 0.3s ease';
    
    document.body.appendChild(notification);
    
    // Animate in
    requestAnimationFrame(() => {
      notification.style.opacity = '1';
      notification.style.transform = 'translateX(0)';
    });
    
    // Auto remove
    setTimeout(() => {
      notification.style.opacity = '0';
      notification.style.transform = 'translateX(100%)';
      setTimeout(() => {
        if (notification.parentNode) {
          notification.parentNode.removeChild(notification);
        }
      }, 300);
    }, duration);
    
    return notification;
  }

  // Utility Methods
  fadeIn(element, duration = 300) {
    element.style.opacity = '0';
    element.style.display = 'block';
    
    const start = performance.now();
    const animate = (currentTime) => {
      const elapsed = currentTime - start;
      const progress = Math.min(elapsed / duration, 1);
      
      element.style.opacity = progress;
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }

  fadeOut(element, duration = 300) {
    const start = performance.now();
    const startOpacity = parseFloat(getComputedStyle(element).opacity);
    
    const animate = (currentTime) => {
      const elapsed = currentTime - start;
      const progress = Math.min(elapsed / duration, 1);
      
      element.style.opacity = startOpacity * (1 - progress);
      
      if (progress >= 1) {
        element.style.display = 'none';
      } else {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }

  slideDown(element, duration = 300) {
    element.style.height = '0';
    element.style.overflow = 'hidden';
    element.style.display = 'block';
    
    const targetHeight = element.scrollHeight;
    const start = performance.now();
    
    const animate = (currentTime) => {
      const elapsed = currentTime - start;
      const progress = Math.min(elapsed / duration, 1);
      
      element.style.height = `${targetHeight * this.easeOutCubic(progress)}px`;
      
      if (progress >= 1) {
        element.style.height = '';
        element.style.overflow = '';
      } else {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }

  slideUp(element, duration = 300) {
    const startHeight = element.offsetHeight;
    const start = performance.now();
    
    element.style.overflow = 'hidden';
    
    const animate = (currentTime) => {
      const elapsed = currentTime - start;
      const progress = Math.min(elapsed / duration, 1);
      
      element.style.height = `${startHeight * (1 - this.easeOutCubic(progress))}px`;
      
      if (progress >= 1) {
        element.style.display = 'none';
        element.style.height = '';
        element.style.overflow = '';
      } else {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }
}

// Auto-initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    window.sequoiaTheme = new SequoiaTheme();
  });
} else {
  window.sequoiaTheme = new SequoiaTheme();
}

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
  module.exports = SequoiaTheme;
}