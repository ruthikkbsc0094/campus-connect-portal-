/**
 * ==============================================================================
 * EXPERIMENT 3: Client-Side Scripting with JavaScript
 * DOM Manipulation, Events, and Dynamic Content
 * Course: CS3301 - Full Stack Development | RV University
 * ==============================================================================
 * 
 * Objectives Implemented:
 * 1. DOM Selection: document.getElementById(), querySelector(), querySelectorAll()
 * 2. Event Handling:
 *    - 'click': Add Notice, Toggle Style Mode, Delete Notice, Complete Notice, Clear All
 *    - 'input': Real-time live text reflection and character count display
 *    - 'keydown': Keyboard event capturing 'Enter' to add and 'Escape' to clear
 * 3. Dynamic DOM Updates:
 *    - Changing displayed text (live preview, total counter, status message)
 *    - Toggling styles (card accent mode, completed strikethrough)
 *    - Creating and appending new list elements (document.createElement, appendChild)
 *    - Removing selected list items (item.remove())
 * 4. Zero Page Reload: Client-side event interception via preventDefault()
 */

(function initExperiment3() {
  // Prevent duplicate execution if script is loaded multiple times
  if (window.__experiment3Initialized) return;

  function setup() {
    // --- Step 1: DOM Element Selection ---
    const inputField   = document.getElementById('exp3-input');
    const btnAdd       = document.getElementById('exp3-btn-add');
    const btnTheme     = document.getElementById('exp3-btn-theme');
    const btnClear     = document.getElementById('exp3-btn-clear');
    const liveText     = document.getElementById('exp3-live-text');
    const charCount    = document.getElementById('exp3-char-count');
    const noticeList   = document.getElementById('exp3-list');
    const counterPill  = document.getElementById('exp3-counter');
    const statusMsg    = document.getElementById('exp3-status-msg');
    const emptyState   = document.getElementById('exp3-empty-state');
    const card         = document.getElementById('exp3-card');

    // If elements are not on this page, exit gracefully
    if (!inputField || !btnAdd || !noticeList) return;
    window.__experiment3Initialized = true;

    // Default sample notices to showcase on initial load
    const defaultNotices = [
      { text: "CS3301 Full Stack Lab Experiment 3 Record Submission Due Tomorrow", tag: "Academic", time: "10:30 AM" },
      { text: "RV University Tech Fest 2026: Hackathon Team Registrations Open", tag: "Event", time: "09:15 AM" },
      { text: "Central Library by Brigade Foundation: New Digital E-Books Available", tag: "Library", time: "Yesterday" }
    ];

    // --- Step 2: Helper Functions for Dynamic DOM Updates ---

    // Update the dynamic counter and empty state visibility
    function updateListState() {
      const items = noticeList.querySelectorAll('.exp3-item');
      const count = items.length;

      if (counterPill) {
        counterPill.textContent = `Total: ${count}`;
        counterPill.style.backgroundColor = count > 0 ? '#0A2240' : '#64748b';
      }

      if (emptyState) {
        emptyState.style.display = count === 0 ? 'block' : 'none';
      }
    }

    // Update status message with dynamic feedback
    function setStatus(message, isSuccess = true) {
      if (!statusMsg) return;
      statusMsg.textContent = message;
      statusMsg.style.color = isSuccess ? '#15803d' : '#b91c1c';
      setTimeout(() => {
        statusMsg.textContent = 'Click notice text to toggle done | Click ✕ to remove';
        statusMsg.style.color = '#64748b';
      }, 3500);
    }

    // Function to create and append a new list item (DOM createElement & appendChild)
    function createNoticeItem(text, tag = "Notice", timestamp = null) {
      const li = document.createElement('li');
      li.className = 'exp3-item';

      const timeStr = timestamp || new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

      // Build inner structure using DOM elements
      const contentDiv = document.createElement('div');
      contentDiv.className = 'exp3-item-content';

      const badge = document.createElement('span');
      badge.className = 'exp3-item-badge';
      badge.textContent = tag;

      const textSpan = document.createElement('span');
      textSpan.className = 'exp3-item-text';
      textSpan.textContent = text;
      textSpan.title = "Click to mark as completed / pending";

      const timeSpan = document.createElement('span');
      timeSpan.className = 'exp3-item-time';
      timeSpan.textContent = `• ${timeStr}`;

      contentDiv.appendChild(badge);
      contentDiv.appendChild(textSpan);
      contentDiv.appendChild(timeSpan);

      // Actions wrapper
      const actionsDiv = document.createElement('div');
      actionsDiv.className = 'exp3-item-actions';

      // Toggle Done Button
      const btnDone = document.createElement('button');
      btnDone.type = 'button';
      btnDone.className = 'exp3-action-btn exp3-btn-done';
      btnDone.innerHTML = '✓';
      btnDone.title = 'Toggle status';

      // Remove / Delete Button
      const btnDelete = document.createElement('button');
      btnDelete.type = 'button';
      btnDelete.className = 'exp3-action-btn exp3-btn-del';
      btnDelete.innerHTML = '✕';
      btnDelete.title = 'Remove notice';

      actionsDiv.appendChild(btnDone);
      actionsDiv.appendChild(btnDelete);

      li.appendChild(contentDiv);
      li.appendChild(actionsDiv);

      // --- Attach Event Handlers to Dynamic Element ---

      // Toggle 'completed' class on click (Style & Text toggle)
      function toggleComplete() {
        li.classList.toggle('exp3-completed');
        const isDone = li.classList.contains('exp3-completed');
        badge.textContent = isDone ? 'Done' : tag;
        badge.style.backgroundColor = isDone ? '#16a34a' : '#F2A900';
        setStatus(isDone ? `Marked notice as done!` : `Reopened notice.`);
      }

      textSpan.addEventListener('click', toggleComplete);
      btnDone.addEventListener('click', toggleComplete);

      // Remove item on delete button click (DOM removal)
      btnDelete.addEventListener('click', function(e) {
        e.stopPropagation();
        // Visual exit animation
        li.style.transform = 'translateX(20px)';
        li.style.opacity = '0';
        setTimeout(() => {
          li.remove(); // Native DOM element removal
          updateListState();
          setStatus(`Notice removed successfully.`);
        }, 200);
      });

      return li;
    }

    // Function to handle adding a notice from input field
    function handleAddNotice() {
      const rawText = inputField.value.trim();

      if (rawText === '') {
        inputField.focus();
        setStatus('⚠️ Please enter text before adding a notice!', false);
        inputField.style.borderColor = '#ef4444';
        setTimeout(() => { inputField.style.borderColor = ''; }, 1500);
        return;
      }

      // Create and append the new element
      const newItem = createNoticeItem(rawText, 'Student Notice');
      noticeList.appendChild(newItem);

      // Reset input field and live preview
      inputField.value = '';
      if (liveText) liveText.textContent = 'Start typing above to see live DOM input reflection...';
      if (charCount) charCount.textContent = '0 characters';

      updateListState();
      setStatus(`🎉 New notice added: "${rawText.slice(0, 30)}${rawText.length > 30 ? '...' : ''}"`);
      inputField.focus();
    }

    // --- Step 3: Event Listeners Registration ---

    // 1. CLICK EVENT: Add Notice Button
    btnAdd.addEventListener('click', function(e) {
      e.preventDefault();
      handleAddNotice();
    });

    // 2. INPUT EVENT: Real-Time Typing Display (Text Input Event)
    inputField.addEventListener('input', function(e) {
      const currentVal = e.target.value;
      const length = currentVal.length;

      if (liveText) {
        if (length === 0) {
          liveText.textContent = 'Start typing above to see live DOM input reflection...';
          liveText.style.color = '#94a3b8';
          liveText.style.fontStyle = 'italic';
        } else {
          liveText.textContent = `“${currentVal}”`;
          liveText.style.color = '#0A2240';
          liveText.style.fontStyle = 'normal';
        }
      }

      if (charCount) {
        charCount.textContent = `${length} character${length === 1 ? '' : 's'}`;
        charCount.style.color = length > 60 ? '#f59e0b' : '#64748b';
      }
    });

    // 3. KEYBOARD EVENT: Handle 'Enter' and 'Escape' keys
    inputField.addEventListener('keydown', function(e) {
      if (e.key === 'Enter') {
        e.preventDefault(); // Prevent standard form submit or page reload
        handleAddNotice();
      } else if (e.key === 'Escape') {
        inputField.value = '';
        if (liveText) liveText.textContent = 'Start typing above to see live DOM input reflection...';
        if (charCount) charCount.textContent = '0 characters';
        setStatus('Cleared input text.');
        inputField.blur();
      }
    });

    // 4. CLICK EVENT: Toggle Style / Card Theme
    if (btnTheme && card) {
      btnTheme.addEventListener('click', function() {
        card.classList.toggle('exp3-card-accent');
        const isAccent = card.classList.contains('exp3-card-accent');
        btnTheme.innerHTML = isAccent ? '<span>☀️</span> Classic Style' : '<span>🎨</span> Toggle Style';
        setStatus(isAccent ? 'Applied Accent Contrast Style to Notice Board.' : 'Reverted to Classic Style.');
      });
    }

    // 5. CLICK EVENT: Clear All Notices
    if (btnClear) {
      btnClear.addEventListener('click', function() {
        const items = noticeList.querySelectorAll('.exp3-item');
        if (items.length === 0) {
          setStatus('Board is already empty!', false);
          return;
        }

        if (confirm('Are you sure you want to clear all active notices?')) {
          noticeList.innerHTML = '';
          updateListState();
          setStatus('All notices have been cleared from the board.');
        }
      });
    }

    // --- Step 4: Populate Initial Default Notices ---
    defaultNotices.forEach(item => {
      const li = createNoticeItem(item.text, item.tag, item.time);
      noticeList.appendChild(li);
    });

    updateListState();
    console.log('[Experiment 3] DOM Scripting and Event Listeners successfully initialized.');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setup);
  } else {
    setup();
  }
})();
