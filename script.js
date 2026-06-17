// --- DUAL MODE APP INITIALIZATION SYSTEM ---
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxO7i9c2-r8CD6P_94w0wErI36B6499mPqv3Dz9PQBQpUdG5Ve_cGDtppDZoHotfm-Z/exec";
window.cloudSalesHistory = [];

function initializeSystem() {
  // If inside the Android tablet app, run native bypass
  if (window.AndroidBridge && typeof window.AndroidBridge.fetchExpirationDate === 'function') {

    // Create connection links so Android can feed data back into our script
    window.handleNativeResponse = function(jsonString) {
      try {
        const data = JSON.parse(jsonString);
        const expirationDate = new Date(data.expirationDate);
        window.cloudSalesHistory = data.history || [];
        if (checkActivation(expirationDate)) {
            document.getElementById('loadingScreen').remove();
            startApp();
        }
      } catch (err) {
        showSystemBlockingError(`JSON Parsing Failed: ${err.message}`);
      }
    };

    window.handleNativeError = function(errorDetails) {
      showSystemBlockingError(`Tablet Network Block: ${errorDetails}`);
    };

    // Trigger the tablet's native OS internet engine
    window.AndroidBridge.fetchExpirationDate();

  } else {
    // Desktop Browser Testing Mode Fallback
    const fallbackUrl = SCRIPT_URL;
    fetch(fallbackUrl)
      .then(res => res.json())
      .then(data => {
        const expirationDate = new Date(data.expirationDate);
        window.cloudSalesHistory = data.history || [];
        if (checkActivation(expirationDate)) {
          document.getElementById('loadingScreen').remove();
          startApp();
        }
      })
      .catch(err => showSystemBlockingError(`Browser Mode Error: ${err.message}`));
  }
}

function checkActivation(expirationDate) {
  const today = new Date();
  if (today > expirationDate) {
    document.body.innerHTML = `
      <div style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background-color: #dfedea; background-image: radial-gradient(at 0% 0%, rgba(218, 198, 255, 0.65) 0px, transparent 45%), radial-gradient(at 100% 0%, rgba(181, 236, 255, 0.75) 0px, transparent 45%), linear-gradient(135deg, #f3f4f6 0%, #d1d5db 100%); z-index: 99999; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; font-family: 'Segoe UI', -apple-system, sans-serif; padding: 20px; box-sizing: border-box;">
        <div style="font-size: 3.5em; margin-bottom: 10px; filter: drop-shadow(0 4px 10px rgba(0,0,0,0.05));">🔒</div>

        <h1 style="font-size: 2.4em; font-weight: 800; color: #e74c3c; margin: 0 0 12px 0; letter-spacing: -0.5px;">ACTIVATION EXPIRED</h1>

        <p style="font-size: 1.25em; color: #2c1e4d; font-weight: 700; max-width: 650px; margin: 0 0 6px 0; line-height: 1.4;">The usage period for Casablanca has ended.</p>

        <p style="color: #4a4a4a; font-size: 1.05em; font-weight: 600; margin: 0 0 30px 0;">Please contact staff team to Re-Activate.</p>

        <button onclick="window.location.reload()" style="padding: 14px 32px; background: linear-gradient(135deg, #22c55e 0%, #15803d 100%); color: #fff; font-weight: bold; border: 1px solid rgba(255, 255, 255, 0.2); border-radius: 30px; font-size: 1.05em; cursor: pointer; box-shadow: 0 6px 20px rgba(34, 197, 94, 0.25), inset 0 2px 4px rgba(255, 255, 255, 0.3); text-shadow: 0 1px 2px rgba(0,0,0,0.1); outline: none;">
          🔄 RETRY CONNECTION
        </button>

        <div style="margin-top: 40px; font-family: monospace; font-size: 0.88em; color: #7f8c8d; font-weight: 700; letter-spacing: 0.5px; background: rgba(0, 0, 0, 0.04); padding: 6px 14px; border-radius: 8px; border: 1px dashed rgba(0,0,0,0.1);">
          System ID: MS-POS-1001
        </div>
      </div>
    `;
    return false;
  }
  return true;
}

function showSystemBlockingError(errorMsg) {
  document.body.innerHTML = `
    <div style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background-color: #dfedea; background-image: radial-gradient(at 0% 0%, rgba(218, 198, 255, 0.65) 0px, transparent 45%), radial-gradient(at 100% 0%, rgba(181, 236, 255, 0.75) 0px, transparent 45%), linear-gradient(135deg, #f3f4f6 0%, #d1d5db 100%); z-index: 99999; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; font-family: 'Segoe UI', -apple-system, sans-serif; padding: 20px; box-sizing: border-box;">
      <div style="font-size: 3.5em; margin-bottom: 10px; filter: drop-shadow(0 4px 10px rgba(0,0,0,0.05));">📡</div>

      <h1 style="font-size: 2.4em; font-weight: 800; color: #2c1e4d; margin: 0 0 12px 0; letter-spacing: -0.5px;">Error Connecting.</h1>

      <p style="font-size: 1.15em; color: #4a4a4a; font-weight: 600; max-width: 650px; margin: 0 0 8px 0; line-height: 1.4;">The app couldn't connect to Internet.</p>

      <p style="color: #6b7280; font-size: 0.95em; font-family: monospace; font-weight: 700; margin: 0 0 30px 0; background: rgba(0,0,0,0.05); padding: 6px 14px; border-radius: 8px; word-break: break-all;">Details: No Internet connection.</p>

      <button onclick="window.location.reload()" style="padding: 14px 32px; background: linear-gradient(135deg, #06b6d4 0%, #0d9488 100%); color: #fff; font-weight: bold; border: 1px solid rgba(255, 255, 255, 0.2); border-radius: 30px; font-size: 1.05em; cursor: pointer; box-shadow: 0 6px 20px rgba(6, 182, 212, 0.25), inset 0 2px 4px rgba(255, 255, 255, 0.3); text-shadow: 0 1px 2px rgba(0,0,0,0.1); outline: none;">
        🔄 Retry
      </button>
    </div>
  `;
}

function startApp() {
  const itemPrices = {
    'Gyros': 1950, 'Durum': 2150, 'Falafel': 1850, 'Falafel Durum': 2150, 'Fries': 990, 'Box': 2200,
    'Med Plate Gyros': 2450, 'Lrg Plate Gyros': 2950, 'Med Plate Falafel': 2350, 'Lrg Plate Falafel': 2850,
    'Baklava': 900,'Baklava Pistatio': 1100, 'Marlinka': 900, '0.5L Drink': 550, '0.75L Drink': 750, 'Toma': 800, 'Pita': 300, 'Dolma': 300, 'Falafel (Side)': 300
  };

  const meatOnlyPrices = {
    'Gyros': 2750, 'Durum': 2850, 'Box': 2900, 'Med Plate Gyros': 3150, 'Lrg Plate Gyros': 4000
  };

  let cart = [];
  let kitchenOrders = [];
  let currentSelection = "";
  let isStudentDiscount = false;
  let isOnlyMeatActive = false;

  // Derive continuous next order counter directly from the sheet log history array bounds
  let nextOrderNum = 100;
  if (window.cloudSalesHistory && window.cloudSalesHistory.length > 0) {
    const numericOrders = window.cloudSalesHistory
      .map(item => parseInt(item.orderNum))
      .filter(num => !isNaN(num));
    if (numericOrders.length > 0) {
      nextOrderNum = Math.max(...numericOrders) + 1;
    }
  }

  function toggleSubMenu(menuId) {
    const target = document.getElementById(menuId);
    const wasVisible = target.style.display === 'grid';
    document.querySelectorAll('.sub-menu').forEach(m => m.style.display = 'none');
    if (!wasVisible) target.style.display = 'grid';
  }

  function toggleStudentDiscount() {
    isStudentDiscount = !isStudentDiscount;
    document.getElementById('studentBtn').classList.toggle('active', isStudentDiscount);
    renderCart();
  }

  function openCustomizer(itemName) {
    currentSelection = itemName;
    isOnlyMeatActive = false;
    document.getElementById('customizingName').innerText = itemName;
    document.getElementById('categoryContainer').style.display = 'none';
    document.getElementById('itemCustomizer').style.display = 'block';

    const canHaveOnlyMeat = meatOnlyPrices.hasOwnProperty(itemName);
    const meatBtn = document.getElementById('meatModeBtn');
    meatBtn.style.display = canHaveOnlyMeat ? 'block' : 'none';
    meatBtn.classList.remove('active');
    meatBtn.innerText = '🥩 ONLY MEAT MODE';

    const meatItems = ['Gyros', 'Durum', 'Box', 'Med Plate Gyros', 'Lrg Plate Gyros'];
    document.getElementById('extraMeatOpt').style.display = meatItems.includes(itemName) ? 'flex' : 'none';
    resetCheckboxes();
  }

  function toggleOnlyMeatMode() {
    isOnlyMeatActive = !isOnlyMeatActive;
    const banner = document.getElementById('meatModeBtn');
    if(isOnlyMeatActive) {
        banner.classList.add('active');
        banner.innerText = '✅ ONLY MEAT ACTIVE';
        document.querySelectorAll('#toppingOptions input').forEach(cb => { if(!cb.dataset.price) cb.checked = false; });
    } else {
        banner.classList.remove('active');
        banner.innerText = '🥩 ONLY MEAT MODE';
        resetCheckboxes();
    }
  }

  function closeCustomizer() {
    document.getElementById('categoryContainer').style.display = 'block';
    document.getElementById('itemCustomizer').style.display = 'none';
  }

  function resetCheckboxes() {
    document.querySelectorAll('#toppingOptions input').forEach(cb => {
      cb.checked = !(cb.value === "Sajt" || cb.value === "Casablanka" || cb.value === "Spicy sauce" || cb.value === "Extra Meat");
    });
  }

  function confirmItem() {
    const checkboxes = document.querySelectorAll('#toppingOptions input:checked');
    let basePrice = isOnlyMeatActive ? meatOnlyPrices[currentSelection] : (itemPrices[currentSelection] || 0);
    let extras = [];
    if(isOnlyMeatActive) extras.push("ONLY MEAT");

    checkboxes.forEach(cb => {
      extras.push(cb.value);
      if(cb.dataset.price) basePrice += parseInt(cb.dataset.price);
    });

    cart.push({ name: currentSelection, price: basePrice, extras: extras, isOnlyMeat: isOnlyMeatActive });
    closeCustomizer();
    renderCart();
  }

  function addSimpleItem(name) {
    cart.push({ name: name, price: itemPrices[name] || 0, extras: [], isOnlyMeat: false });
    renderCart();
  }

  function renderCart() {
    const list = document.getElementById('cartList');
    list.innerHTML = '';
    let subTotal = 0;
    let totalDiscount = 0;

    cart.forEach((item, index) => {
      subTotal += item.price;
      if (isStudentDiscount && !['0.5L Drink', '0.75L Drink', 'Toma'].includes(item.name)) totalDiscount += (item.price * 0.1);

      const li = document.createElement('li');
      li.style.display = 'flex'; li.style.justifyContent = 'space-between'; li.style.padding = '4px 0'; li.style.fontSize = '0.85em';
      li.innerHTML = `<span>${item.isOnlyMeat ? '🥩 ' : ''}${item.name}</span><span>${item.price} <button onclick=\"removeFromCart(${index})\" style=\"color:red;border:none;background:none;padding:0 5px;\">✕</button></span>`;
      list.appendChild(li);
    });

    document.getElementById('discountDiff').innerText = totalDiscount > 0 ? `Saved: -${Math.round(totalDiscount)} Ft` : '';
    document.getElementById('cartTotal').innerText = `${Math.round(subTotal - totalDiscount)} Ft`;
  }

  function removeFromCart(index) { cart.splice(index, 1); renderCart(); }

  function sendToKitchen() {
    if (cart.length === 0) return;

    // INTERNET CHECK: Intercept operations immediately if network adapter goes offline
    if (!navigator.onLine) {
      showSystemBlockingError("Connection dropped before syncing transaction.");
      return;
    }

    const orderNum = nextOrderNum++;
    const kitchenItems = cart.map(item => {
      let finalP = item.price;
      if (isStudentDiscount && !['0.5L Drink', '0.75L Drink', 'Toma'].includes(item.name)) finalP = Math.round(item.price * 0.9);
      return { ...item, displayPrice: finalP };
    });

    const total = kitchenItems.reduce((acc, curr) => acc + curr.displayPrice, 0);

    const descriptionString = kitchenItems.map(item => {
      let prefixIcons = "";
      if (item.isOnlyMeat) prefixIcons += "🥩";
      if (item.extras.includes("Extra Meat")) prefixIcons += "🍖";
      if (item.extras.includes("Sajt")) prefixIcons += "🧀";
      if (item.extras.includes("Casablanka")) prefixIcons += "👑";
      if (prefixIcons !== "") prefixIcons += " ";
      return `${prefixIcons}${item.name} (${item.displayPrice} Ft)`;
    }).join(' + ');

    const now = new Date();
    const timestamp = `${now.getFullYear()}. ${String(now.getMonth() + 1).padStart(2, '0')}. ${String(now.getDate()).padStart(2, '0')}. ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;

    fetch(`${SCRIPT_URL}?action=saveOrder&orderNum=${orderNum}&total=${total}&description=${encodeURIComponent(descriptionString)}`)
      .then(res => console.log("Order successfully saved!"))
      .catch(err => {
        console.error("Sheet synchronization failed:", err);
        showSystemBlockingError(`Sync failure: ${err.message}`);
      });

    if (!window.cloudSalesHistory) window.cloudSalesHistory = [];
    window.cloudSalesHistory.push({
      orderNum: orderNum.toString(),
      date: timestamp,
      total: total.toString(),
      description: descriptionString
    });

    kitchenOrders.push({
      id: orderNum,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      items: kitchenItems,
      finalTotal: total
    });

    cart = [];
    isStudentDiscount = false;
    document.getElementById('studentBtn').classList.remove('active');
    renderCart();
    renderKitchen();
  }

  function renderKitchen() {
    const display = document.getElementById('kitchenDisplay');
    display.innerHTML = '';
    kitchenOrders.forEach((order, index) => {
      const ticket = document.createElement('div');
      ticket.className = 'kitchen-ticket';

      let itemsHtml = order.items.map(item => {
        let prefixIcons = "";
        if (item.isOnlyMeat) prefixIcons += "🥩 ";
        if (item.extras.includes("Extra Meat")) prefixIcons += "🍖 ";
        if (item.extras.includes("Sajt")) prefixIcons += "🧀 ";
        if (item.extras.includes("Casablanka")) prefixIcons += "👑 ";

        return `
          <li style="margin-top:10px;">
            <div class="ticket-item-row">
              <span class="${item.isOnlyMeat ? 'meat-warning' : ''}">• ${prefixIcons}${item.name}</span>
              <span>${item.displayPrice} Ft</span>
            </div>
          </li>
          <div class="extras">${item.extras.join(', ')}</div>
        `;
      }).join('');

      ticket.innerHTML = `<div style=\"display:flex;justify-content:space-between;font-weight:bold;border-bottom:2px solid #333;\"><span>#${order.id}</span><span>${order.time}</span></div><ul class=\"ticket-items\">${itemsHtml}</ul><div style=\"text-align:right; font-weight:bold; border-top:1px dashed #333; padding-top:5px; margin-top:10px;\">TOTAL: ${order.finalTotal} Ft</div><button class=\"btn-send\" style=\"background:var(--primary);padding:10px;margin-top:15px;\" onclick=\"completeOrder(${index})\">DONE</button>`;
      display.appendChild(ticket);
    });
  }

  function completeOrder(index) {
    kitchenOrders.splice(index, 1);
    renderKitchen();
  }

  // Forces system elements to present the Lock Screen panel state on modal display triggers
  function openHistoryModal() {
    document.getElementById('historyLockScreen').style.display = 'flex';
    document.getElementById('historyDataView').style.display = 'none';
    document.getElementById('historyPasswordInput').value = '';
    document.getElementById('historyModal').style.setProperty('display', 'flex', 'important');
    setTimeout(() => document.getElementById('historyPasswordInput').focus(), 120);
  }

  // NEW: Live Verification processing function querying cell G4 down the pipeline asynchronously
  function checkHistoryPassword() {
    const entered = document.getElementById('historyPasswordInput').value.trim();
    // Dynamically query the unlock button inside the template structure
    const unlockBtn = document.querySelector('#historyLockScreen button[onclick="checkHistoryPassword()"]');

    if (!entered) return;

    // INTERNET CHECK: Block password attempts early if network drops out
    if (!navigator.onLine) {
      alert("📡 Connection error. No network link available to check password.");
      return;
    }

    // Provide immediate visual status feedback to the operator
    const originalText = unlockBtn.innerText;
    unlockBtn.innerText = "Verifying... ⏳";
    unlockBtn.disabled = true;

    // Issue a live validation handshake request to the deployment URL
    fetch(`${SCRIPT_URL}?action=checkPassword&password=${encodeURIComponent(entered)}`)
      .then(res => res.json())
      .then(data => {
        // Restore button interactive capability states
        unlockBtn.innerText = originalText;
        unlockBtn.disabled = false;

        if (data.success === true) {
          document.getElementById('historyLockScreen').style.display = 'none';
          document.getElementById('historyDataView').style.display = 'flex';
        } else {
          alert("❌ Incorrect Password! Access Denied.");
          document.getElementById('historyPasswordInput').value = '';
          document.getElementById('historyPasswordInput').focus();
        }
      })
      .catch(err => {
        unlockBtn.innerText = originalText;
        unlockBtn.disabled = false;
        alert("📡 Connection error. Could not verify password with server.");
        console.error(err);
      });
  }

  // Purges volatile screen components completely on dismissal actions
  function closeHistoryModal() {
    document.getElementById('historyModal').style.setProperty('display', 'none', 'important');
    document.getElementById('historyStartDate').value = '';
    document.getElementById('historyEndDate').value = '';
    document.getElementById('historyTableBody').innerHTML = '';
    document.getElementById('historyTotalAmount').innerHTML = 'Total Amount: 0 Ft';
    document.getElementById('historyPasswordInput').value = '';
    document.getElementById('historyLockScreen').style.display = 'flex';
    document.getElementById('historyDataView').style.display = 'none';
  }

  function loadFilteredSales() {
    const startVal = document.getElementById('historyStartDate').value;
    const endVal = document.getElementById('historyEndDate').value;
    const loader = document.getElementById('historyInlineLoading');
    const tableBody = document.getElementById('historyTableBody');
    const totalLabel = document.getElementById('historyTotalAmount');

    if (!startVal || !endVal) {
      alert("Please select both start and end dates.");
      return;
    }

    // INTERNET CHECK: Trigger terminal error block if user searches records with no data stream connection
    if (!navigator.onLine) {
      closeHistoryModal();
      showSystemBlockingError("Lost sync with server database while accessing logs.");
      return;
    }

    loader.style.display = 'flex';

    setTimeout(() => {
      tableBody.innerHTML = '';
      let runningSum = 0;

      window.cloudSalesHistory.forEach(item => {
        if (!item.date) return;

        let formattedIsoDate = "";
        if (item.date.includes('.')) {
          const parts = item.date.split('.');
          if (parts.length >= 3) {
            const y = parts[0].trim();
            const m = parts[1].trim().padStart(2, '0');
            const d = parts[2].trim().padStart(2, '0');
            formattedIsoDate = `${y}-${m}-${d}`;
          }
        } else {
          try {
            const parsed = new Date(item.date);
            if (!isNaN(parsed.getTime())) {
              formattedIsoDate = parsed.toISOString().split('T')[0];
            }
          } catch(e) {}
        }

        if (formattedIsoDate && formattedIsoDate >= startVal && formattedIsoDate <= endVal) {
          const numericalAmount = parseInt(item.total) || 0;
          runningSum += numericalAmount;

          tableBody.innerHTML += `
            <tr>
              <td>${item.date}</td>
              <td style=\"font-weight: bold;\">#${item.orderNum}</td>
              <td style=\"color: #666; font-size: 0.88em;\">${item.description || '-'}</td>
              <td>${numericalAmount.toLocaleString()} Ft</td>
            </tr>
          `;
        }
      });

      totalLabel.innerHTML = `Total Amount: ${runningSum.toLocaleString()} Ft`;
      loader.style.display = 'none';
    }, 400);
  }

  window.openHistoryModal = openHistoryModal;
  window.checkHistoryPassword = checkHistoryPassword;
  window.closeHistoryModal = closeHistoryModal;
  window.loadFilteredSales = loadFilteredSales;
  window.toggleSubMenu = toggleSubMenu;
  window.toggleStudentDiscount = toggleStudentDiscount;
  window.openCustomizer = openCustomizer;
  window.toggleOnlyMeatMode = toggleOnlyMeatMode;
  window.closeCustomizer = closeCustomizer;
  window.confirmItem = confirmItem;
  window.addSimpleItem = addSimpleItem;
  window.removeFromCart = removeFromCart;
  window.sendToKitchen = sendToKitchen;
  window.completeOrder = completeOrder;
}

initializeSystem();