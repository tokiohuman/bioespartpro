// Check theme on load
let initialTheme = null;
try {
    initialTheme = localStorage.getItem('bioespart_theme');
} catch (e) {
    console.warn('localStorage is not available', e);
}


if (initialTheme === 'monochromatic') {
    document.body.classList.add('monochromatic-theme');
} else if (initialTheme === 'amber') {
    document.body.classList.add('amber-theme');
} else if (initialTheme === 'nature') {
    document.body.classList.add('nature-theme');
} else if (initialTheme === 'elegant') {
    document.body.classList.add('elegant-theme');
} else if (initialTheme === 'coco') {
    document.body.classList.add('coco-theme');
} else if (initialTheme === 'crimson') {
    document.body.classList.add('crimson-theme');
} else if (initialTheme === 'bioespart') {
    document.body.classList.add('bioespart-theme');
}

document.addEventListener('DOMContentLoaded', () => {
    // ==========================================
    // 1. DATA DEFINITIONS MOVED TO data.js
    // ==========================================

    // ==========================================
    // 2. DOM ELEMENTS
    // ==========================================
    const sidebar = document.getElementById('sidebar');
    const sidebarToggle = document.getElementById('sidebarToggle');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const userProfileBtn = document.getElementById('userProfileBtn');
    const userDropdown = document.getElementById('userDropdown');
    const searchInput = document.getElementById('searchInput');
    const recordsTableBody = document.getElementById('recordsTableBody');
    const tableEmptyState = document.getElementById('tableEmptyState');
    const departmentList = document.getElementById('departmentList');
    const deviceList = document.getElementById('deviceList');
    const quickActionsGrid = document.getElementById('quickActionsGrid');
    
    // Modal Elements
    const modal = document.getElementById('reusableModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const modalCancelBtn = document.getElementById('modalCancelBtn');
    const modalActionBtn = document.getElementById('modalActionBtn');
    const btnAdminUser = document.getElementById('btnAdminUser');
    const btnAddEmployee = document.getElementById('btnAddEmployee');
    const btnExportCSV = document.getElementById('btnExportCSV');


    // ==========================================
    // 3. UI INTERACTIONS & EVENTS
    // ==========================================
    
    // Fixed User Profile Toggle
    const fixedUserProfile = document.getElementById('fixedUserProfile');
    const minimizeProfileBtn = document.getElementById('minimizeProfileBtn');
    
    if (fixedUserProfile) {
        fixedUserProfile.addEventListener('click', (e) => {
            if (fixedUserProfile.classList.contains('minimized')) {
                fixedUserProfile.classList.remove('minimized');
            }
        });
        
        if (minimizeProfileBtn) {
            minimizeProfileBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                fixedUserProfile.classList.add('minimized');
            });
        }
    }



    // Sidebar Toggle
    sidebarToggle.addEventListener('click', () => {
        sidebar.classList.toggle('collapsed');
    });

    mobileMenuBtn.addEventListener('click', () => {
        sidebar.classList.toggle('mobile-open');
    });

    // Notification Dropdown
    const headerNotificationBtn = document.getElementById('headerNotificationBtn');
    const notificationDropdown = document.getElementById('notificationDropdown');
    const viewAllAlertsBtn = document.getElementById('viewAllAlertsBtn');

    if (headerNotificationBtn && notificationDropdown) {
        headerNotificationBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            // Close user dropdown if open
            userDropdown.classList.remove('show');
            userProfileBtn.setAttribute('aria-expanded', 'false');
            
            // Toggle notification dropdown
            const isShowing = notificationDropdown.style.display === 'block';
            if (isShowing) {
                notificationDropdown.style.opacity = '0';
                notificationDropdown.style.transform = 'translateY(-10px)';
                setTimeout(() => notificationDropdown.style.display = 'none', 200);
            } else {
                notificationDropdown.style.display = 'block';
                // Trigger reflow
                notificationDropdown.offsetHeight;
                notificationDropdown.style.opacity = '1';
                notificationDropdown.style.transform = 'translateY(0)';
            }
        });
    }

    if (viewAllAlertsBtn) {
        viewAllAlertsBtn.addEventListener('click', (e) => {
            e.preventDefault();
            // Hide dropdown
            if (notificationDropdown) {
                notificationDropdown.style.opacity = '0';
                notificationDropdown.style.transform = 'translateY(-10px)';
                setTimeout(() => notificationDropdown.style.display = 'none', 200);
            }
            // Navigate to alerts view
            const alertsSidebarBtn = document.querySelector('.sidebar__item[data-target="view-alerts"]');
            if (alertsSidebarBtn) alertsSidebarBtn.click();
        });
    }

    // User Dropdown
    userProfileBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        // Close notification dropdown if open
        if (notificationDropdown) {
            notificationDropdown.style.opacity = '0';
            notificationDropdown.style.transform = 'translateY(-10px)';
            setTimeout(() => notificationDropdown.style.display = 'none', 200);
        }
        
        userDropdown.classList.toggle('show');
        const isExpanded = userDropdown.classList.contains('show');
        userProfileBtn.setAttribute('aria-expanded', isExpanded);
    });

    // Close Dropdowns and Modals on outside click
    document.addEventListener('click', (e) => {
        if (!userDropdown.contains(e.target) && !userProfileBtn.contains(e.target)) {
            userDropdown.classList.remove('show');
            userProfileBtn.setAttribute('aria-expanded', 'false');
        }
        
        if (notificationDropdown && headerNotificationBtn) {
            if (!notificationDropdown.contains(e.target) && !headerNotificationBtn.contains(e.target)) {
                notificationDropdown.style.opacity = '0';
                notificationDropdown.style.transform = 'translateY(-10px)';
                setTimeout(() => notificationDropdown.style.display = 'none', 200);
            }
        }
        
        if (window.innerWidth <= 767 && !sidebar.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
            sidebar.classList.remove('mobile-open');
        }
    });

    // Escape key handling
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            userDropdown.classList.remove('show');
            closeModal();
            if (window.innerWidth <= 767) sidebar.classList.remove('mobile-open');
        }
    });

    // Date Picker Initialization with Flatpickr
    if (typeof flatpickr !== 'undefined') {
        const flatpickrConfigRange = {
            mode: "range",
            locale: "es",
            dateFormat: "d/m/Y",
            theme: "light"
        };
        
        flatpickr("#datePicker", {
            ...flatpickrConfigRange,
            defaultDate: ["01/06/2026", "30/06/2026"],
            onChange: function(selectedDates, dateStr, instance) {
                const span = document.querySelector('#datePicker span');
                if(span && dateStr) span.textContent = dateStr;
            }
        });
        
        flatpickr("#reportsDateRange", {
            ...flatpickrConfigRange
        });
        
        flatpickr("#attendanceDate", {
            locale: "es",
            dateFormat: "d/m/Y",
            defaultDate: "today",
            theme: "light"
        });
        

    }

    // Animated Counters
    const animateCounters = () => {
        const counters = document.querySelectorAll('.stat-card__value[data-value]');
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-value');
            const duration = 1500; // ms
            const step = target / (duration / 16); // 60fps
            let current = 0;

            const updateCounter = () => {
                current += step;
                if (current < target) {
                    counter.innerText = Math.ceil(current).toLocaleString();
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.innerText = target.toLocaleString();
                }
            };
            updateCounter();
        });
    };

    // ==========================================
    // 4. CHARTS (SVG Vania)
    // ==========================================
    
    const renderLineChart = () => {
        const container = document.getElementById('lineChartContainer');
        const width = container.clientWidth;
        const height = container.clientHeight;
        const padding = { top: 20, right: 0, bottom: 30, left: 40 };
        
        const innerWidth = width - padding.left - padding.right;
        const innerHeight = height - padding.top - padding.bottom;
        
        // Find max value
        const allData = [...chartData.currentWeek, ...chartData.previousWeek];
        const maxVal = 1000; // Fixed as per requirements (hasta 1,000)
        
        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svg.setAttribute("width", "100%");
        svg.setAttribute("height", "100%");
        svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
        
        // Defs for gradient
        const defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
        const gradient = document.createElementNS("http://www.w3.org/2000/svg", "linearGradient");
        gradient.setAttribute("id", "areaGradient");
        gradient.setAttribute("x1", "0%");
        gradient.setAttribute("y1", "0%");
        gradient.setAttribute("x2", "0%");
        gradient.setAttribute("y2", "100%");
        
        const isMono = document.body.classList.contains('monochromatic-theme');
        const isAmber = document.body.classList.contains('amber-theme');
        const isVintage = document.body.classList.contains('vintage-theme');
        const isNature = document.body.classList.contains('nature-theme');
        const isElegant = document.body.classList.contains('elegant-theme');
        const isCoco = document.body.classList.contains('coco-theme');
        const isCrimson = document.body.classList.contains('crimson-theme');
        let themeLineColor = "#1956e3";
        if (isMono) themeLineColor = "#FFFFFF";
        if (isAmber) themeLineColor = "#FF7A00";
        if (isVintage) themeLineColor = "#B59B79";
        if (isNature) themeLineColor = "#9FB768";
        if (isElegant) themeLineColor = "#84A2D6";
        if (isCoco) themeLineColor = "#59802C";
        if (isCrimson) themeLineColor = "#710014";
        
        const stop1 = document.createElementNS("http://www.w3.org/2000/svg", "stop");
        stop1.setAttribute("offset", "0%");
        stop1.setAttribute("stop-color", themeLineColor);
        stop1.setAttribute("stop-opacity", "0.25");
        
        const stop2 = document.createElementNS("http://www.w3.org/2000/svg", "stop");
        stop2.setAttribute("offset", "100%");
        stop2.setAttribute("stop-color", themeLineColor);
        stop2.setAttribute("stop-opacity", "0");
        
        gradient.appendChild(stop1);
        gradient.appendChild(stop2);
        defs.appendChild(gradient);
        svg.appendChild(defs);

        const gridGroup = document.createElementNS("http://www.w3.org/2000/svg", "g");
        const yTicks = 5;
        
        for (let i = 0; i <= yTicks; i++) {
            const y = padding.top + (innerHeight / yTicks) * i;
            const val = maxVal - (maxVal / yTicks) * i;
            
            // Grid line
            const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
            line.setAttribute("x1", padding.left);
            line.setAttribute("y1", y);
            line.setAttribute("x2", width - padding.right);
            line.setAttribute("y2", y);
            line.setAttribute("stroke", "#E6EBF0");
            line.setAttribute("stroke-width", "1");
            
            // Y Label
            const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
            text.setAttribute("x", padding.left - 10);
            text.setAttribute("y", y + 4);
            text.setAttribute("fill", "#64748B");
            text.setAttribute("font-size", "10px");
            text.setAttribute("text-anchor", "end");
            text.textContent = val;
            
            // gridGroup.appendChild(line); // Removed horizontal grid lines
            gridGroup.appendChild(text);
        }
        svg.appendChild(gridGroup);

        // X Labels
        const xStep = innerWidth / (chartData.labels.length - 1);
        const xGroup = document.createElementNS("http://www.w3.org/2000/svg", "g");
        
        chartData.labels.forEach((label, i) => {
            const x = padding.left + (xStep * i);
            const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
            text.setAttribute("x", x);
            text.setAttribute("y", height - 5);
            text.setAttribute("fill", "#64748B");
            text.setAttribute("font-size", "10px");
            text.setAttribute("text-anchor", i === chartData.labels.length - 1 ? "end" : "middle");
            text.textContent = label;
            xGroup.appendChild(text);
        });
        svg.appendChild(xGroup);

        // Lines generator
        const createPath = (data, isDashed) => {
            let pathD = "";
            let areaD = "";
            
            data.forEach((val, i) => {
                const x = padding.left + (xStep * i);
                const y = padding.top + innerHeight - ((val / maxVal) * innerHeight);
                
                if (i === 0) {
                    pathD += `M ${x} ${y} `;
                    areaD += `M ${x} ${innerHeight + padding.top} L ${x} ${y} `;
                } else {
                    // Smooth curve simulation
                    const prevX = padding.left + (xStep * (i - 1));
                    const prevY = padding.top + innerHeight - ((data[i - 1] / maxVal) * innerHeight);
                    const cx1 = prevX + (xStep / 2);
                    const cy1 = prevY;
                    const cx2 = x - (xStep / 2);
                    const cy2 = y;
                    
                    pathD += `C ${cx1} ${cy1}, ${cx2} ${cy2}, ${x} ${y} `;
                    areaD += `C ${cx1} ${cy1}, ${cx2} ${cy2}, ${x} ${y} `;
                }
                
                if (i === data.length - 1) {
                    areaD += `L ${x} ${innerHeight + padding.top} Z`;
                }
            });

            const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
            path.setAttribute("d", pathD);
            path.setAttribute("fill", "none");
            
            let dashedColor = "#93C5FD";
            if (isMono) dashedColor = "#52525B";
            if (isAmber) dashedColor = "#9A4B00";
            if (isVintage) dashedColor = "#8c7e75";
            if (isNature) dashedColor = "#EEE47D";
            if (isElegant) dashedColor = "#ADC4DE";
            if (isCoco) dashedColor = "#F5C71A";
            if (isCrimson) dashedColor = "#B38F6F";
            
            path.setAttribute("stroke", isDashed ? dashedColor : themeLineColor);
            path.setAttribute("stroke-width", isDashed ? "2" : "4");
            
            if (isDashed) {
                path.setAttribute("stroke-dasharray", "5,5");
            } else {
                // Prepare for animation
                path.setAttribute("stroke-dasharray", "5000");
                path.setAttribute("stroke-dashoffset", "5000");
                path.classList.add('chart-solid-line');
                
                // Area
                const area = document.createElementNS("http://www.w3.org/2000/svg", "path");
                area.setAttribute("d", areaD);
                area.setAttribute("fill", "url(#areaGradient)");
                area.style.opacity = 0;
                
                // Animate area appearance
                setTimeout(() => {
                    area.style.transition = "opacity 0.5s ease";
                    area.style.opacity = 1;
                }, 1000);
                
                svg.insertBefore(area, gridGroup.nextSibling);
            }
            
            return path;
        };

        // svg.appendChild(createPath(chartData.previousWeek, true)); // Removed previous week
        svg.appendChild(createPath(chartData.currentWeek, false));

        // Interaction Overlay
        const interactiveGroup = document.createElementNS("http://www.w3.org/2000/svg", "g");
        const tooltipLine = document.createElementNS("http://www.w3.org/2000/svg", "line");
        tooltipLine.setAttribute("y1", padding.top);
        tooltipLine.setAttribute("y2", height - padding.bottom);
        tooltipLine.setAttribute("stroke", "#E6EBF0");
        tooltipLine.setAttribute("stroke-width", "1");
        tooltipLine.style.display = "none";
        interactiveGroup.appendChild(tooltipLine);

        const pointCircle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        pointCircle.setAttribute("r", "4");
        pointCircle.setAttribute("fill", "#FFFFFF");
        pointCircle.setAttribute("stroke", "#2563EB");
        pointCircle.setAttribute("stroke-width", "2");
        pointCircle.style.display = "none";
        interactiveGroup.appendChild(pointCircle);
        svg.appendChild(interactiveGroup);

        // Tooltip DOM Element
        const tooltip = document.createElement('div');
        tooltip.className = 'chart-tooltip';
        container.appendChild(tooltip);

        const overlay = document.createElementNS("http://www.w3.org/2000/svg", "rect");
        overlay.setAttribute("x", padding.left);
        overlay.setAttribute("y", padding.top);
        overlay.setAttribute("width", innerWidth);
        overlay.setAttribute("height", innerHeight);
        overlay.setAttribute("fill", "transparent");
        
        overlay.addEventListener("mousemove", (e) => {
            const rect = svg.getBoundingClientRect();
            const mouseX = e.clientX - rect.left - padding.left;
            
            // Find closest index
            let closestIndex = Math.round(mouseX / xStep);
            closestIndex = Math.max(0, Math.min(closestIndex, chartData.labels.length - 1));
            
            const xPos = padding.left + (xStep * closestIndex);
            const val = chartData.currentWeek[closestIndex];
            const yPos = padding.top + innerHeight - ((val / maxVal) * innerHeight);

            tooltipLine.setAttribute("x1", xPos);
            tooltipLine.setAttribute("x2", xPos);
            tooltipLine.style.display = "block";

            pointCircle.setAttribute("cx", xPos);
            pointCircle.setAttribute("cy", yPos);
            pointCircle.style.display = "block";

            tooltip.innerHTML = `<strong>${val} registros</strong><br/>Semana del ${chartData.labels[closestIndex]}`;
            tooltip.style.left = `${xPos}px`;
            tooltip.style.top = `${yPos - 10}px`;
            tooltip.style.opacity = 1;
        });

        overlay.addEventListener("mouseout", () => {
            tooltipLine.style.display = "none";
            pointCircle.style.display = "none";
            tooltip.style.opacity = 0;
        });

        svg.appendChild(overlay);
        container.innerHTML = '';
        container.appendChild(svg);
        
        // Trigger solid line animation accurately now that it's in the DOM
        const solidLine = svg.querySelector('.chart-solid-line');
        if (solidLine) {
            const length = solidLine.getTotalLength();
            solidLine.setAttribute("stroke-dasharray", length);
            solidLine.setAttribute("stroke-dashoffset", length);
            
            // Force browser reflow
            solidLine.getBoundingClientRect();
            
            solidLine.style.transition = "stroke-dashoffset 1.5s ease-in-out";
            solidLine.setAttribute("stroke-dashoffset", "0");
        }
    };

    const renderDonutChart = () => {
        const container = document.querySelector('.donut-chart-container');
        const size = 200;
        const strokeWidth = 24;
        const radius = (size - strokeWidth) / 2;
        const circumference = radius * 2 * Math.PI;
        
        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svg.setAttribute("width", size);
        svg.setAttribute("height", size);
        svg.setAttribute("viewBox", `0 0 ${size} ${size}`);
        
        // Center Text
        const centerGroup = document.createElementNS("http://www.w3.org/2000/svg", "g");
        
        const totalText = document.createElementNS("http://www.w3.org/2000/svg", "text");
        totalText.setAttribute("x", size/2);
        totalText.setAttribute("y", size/2 - 5);
        totalText.setAttribute("text-anchor", "middle");
        totalText.setAttribute("font-size", "24px");
        totalText.setAttribute("font-weight", "bold");
        totalText.setAttribute("fill", "#111827");
        totalText.textContent = "15";
        
        const labelText = document.createElementNS("http://www.w3.org/2000/svg", "text");
        labelText.setAttribute("x", size/2);
        labelText.setAttribute("y", size/2 + 15);
        labelText.setAttribute("text-anchor", "middle");
        labelText.setAttribute("font-size", "12px");
        labelText.setAttribute("fill", "#64748B");
        labelText.textContent = "Total";
        
        centerGroup.appendChild(totalText);
        centerGroup.appendChild(labelText);
        
        let currentOffset = 0;
        
        const segmentsGroup = document.createElementNS("http://www.w3.org/2000/svg", "g");
        segmentsGroup.style.transformOrigin = "center";
        segmentsGroup.style.transform = "rotate(-90deg)"; // Start at top
        
        const isMono = document.body.classList.contains('monochromatic-theme');
        const isAmber = document.body.classList.contains('amber-theme');
        const isVintage = document.body.classList.contains('vintage-theme');
        const isNature = document.body.classList.contains('nature-theme');
        const isElegant = document.body.classList.contains('elegant-theme');
        const isCoco = document.body.classList.contains('coco-theme');
        const isCrimson = document.body.classList.contains('crimson-theme');
        const monoColors = ['#FFFFFF', '#A1A1AA', '#52525B'];
        const amberColors = ['#FF7A00', '#CC6200', '#9A4B00'];
        const vintageColors = ['#B59B79', '#443C3D', '#8c7e75'];
        const natureColors = ['#9FB768', '#D57530', '#EEE47D'];
        const elegantColors = ['#84A2D6', '#6B553D', '#ADC4DE', '#342B1C'];
        const cocoColors = ['#59802C', '#F5C71A', '#6B4C38'];
        const crimsonColors = ['#710014', '#B38F6F', '#161616', '#F2F1ED'];
        const bioespartColors = ['#818CF8', '#A78BFA', '#E0E7FF'];

        donutData.forEach((item, index) => {
            const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
            const dashArray = (item.percentage / 100) * circumference;
            
            let circleColor = item.color;
            if (isMono) circleColor = monoColors[index % monoColors.length];
            if (isAmber) circleColor = amberColors[index % amberColors.length];
            if (isVintage) circleColor = vintageColors[index % vintageColors.length];
            if (isNature) circleColor = natureColors[index % natureColors.length];
            if (isElegant) circleColor = elegantColors[index % elegantColors.length];
            if (isCoco) circleColor = cocoColors[index % cocoColors.length];
            if (isCrimson) circleColor = crimsonColors[index % crimsonColors.length];
            if (document.body.classList.contains('bioespart-theme')) circleColor = bioespartColors[index % bioespartColors.length];
            
            circle.setAttribute("cx", size/2);
            circle.setAttribute("cy", size/2);
            circle.setAttribute("r", radius);
            circle.setAttribute("fill", "transparent");
            circle.setAttribute("stroke", circleColor);
            circle.setAttribute("stroke-width", strokeWidth);
            
            // Animation setup
            circle.setAttribute("stroke-dasharray", `${dashArray} ${circumference}`);
            circle.setAttribute("stroke-dashoffset", circumference); // Start hidden
            
            // Gap between segments (small offset)
            const gap = index > 0 ? 2 : 0;
            const rotatedOffset = currentOffset - gap;
            circle.style.transformOrigin = "center";
            circle.style.transform = `rotate(${rotatedOffset}deg)`;
            
            // Animate
            setTimeout(() => {
                circle.style.transition = "stroke-dashoffset 1s ease-out";
                circle.setAttribute("stroke-dashoffset", "0");
            }, 100);
            
            // Hover effect
            circle.addEventListener("mouseover", () => {
                circle.setAttribute("stroke-width", strokeWidth + 4);
                totalText.textContent = item.value;
                labelText.textContent = item.label;
            });
            
            circle.addEventListener("mouseout", () => {
                circle.setAttribute("stroke-width", strokeWidth);
                totalText.textContent = "15";
                labelText.textContent = "Total";
            });
            
            segmentsGroup.appendChild(circle);
            
            // Calculate next offset (convert % to degrees)
            currentOffset += (item.percentage / 100) * 360;
        });
        
        svg.appendChild(segmentsGroup);
        svg.appendChild(centerGroup);
        container.innerHTML = '';
        container.appendChild(svg);
    };

    // ==========================================
    // 5. POPULATE DATA
    // ==========================================
    
    const populateDepartments = () => {
        departmentList.innerHTML = departmentsData.map(dept => `
            <li class="department-item">
                <div class="dept-info">
                    <span class="dept-indicator" style="background-color: ${dept.color}"></span>
                    <span>${dept.name}</span>
                </div>
                <span class="dept-count">${dept.count}</span>
            </li>
        `).join('');
    };

    const populateDevices = () => {
        deviceList.innerHTML = devicesData.map(device => `
            <li class="device-item">
                <div class="device-info">
                    <div class="device-icon">
                        <i data-lucide="cpu"></i>
                    </div>
                    <div class="device-details">
                        <span class="device-name">${device.name}</span>
                        <span class="device-location">${device.location}</span>
                    </div>
                </div>
                <div class="device-status">
                    <span class="status-dot ${device.status}"></span>
                    <span>${device.status === 'online' ? 'En línea' : 'Desconectado'}</span>
                </div>
            </li>
        `).join('');
    };

    const populateQuickActions = () => {
        quickActionsGrid.innerHTML = quickActionsData.map(action => `
            <button class="quick-action-btn" data-action="${action.id}">
                <div class="quick-action-icon">${action.icon}</div>
                <div class="quick-action-title">${action.title}</div>
                <div class="quick-action-desc">${action.desc}</div>
            </button>
        `).join('');

        // Add Listeners
        document.querySelectorAll('.quick-action-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const action = btn.getAttribute('data-action');
                if (action === 'sync') {
                    showToast('Dispositivos sincronizados correctamente.', 'success');
                } else if (action === 'download') {
                    downloadCSV();
                } else {
                    const actionData = quickActionsData.find(a => a.id === action);
                    openModal(actionData.title, `<p>Esta es una vista de demostración para <strong>${actionData.title}</strong>.</p>`);
                }
            });
        });
    };

    const renderTable = (data) => {
        if (data.length === 0) {
            recordsTableBody.innerHTML = '';
            recordsTableBody.parentElement.style.display = 'none';
            tableEmptyState.style.display = 'block';
            return;
        }

        recordsTableBody.parentElement.style.display = 'table';
        tableEmptyState.style.display = 'none';

        recordsTableBody.innerHTML = data.map(record => {
            const initial = record.user.charAt(0);
            return `
            <tr>
                <td>
                    <div class="user-cell">
                        <div class="avatar-sm">${initial}</div>
                        <div>
                            <div class="user-name-cell">${record.user}</div>
                            <div class="user-id-cell">ID: ${record.id}</div>
                        </div>
                    </div>
                </td>
                <td>
                    <div>${record.device}</div>
                    <div class="user-id-cell">${record.location}</div>
                </td>
                <td>
                    <span class="pill ${record.type.toLowerCase()}">${record.type}</span>
                </td>
                <td>${record.date}</td>
                <td>${record.method}</td>
            </tr>
        `}).join('');
        
        // Initialize lucide icons for dynamic content
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
    };

    const renderEmployeesTable = (data) => {
        const tbody = document.getElementById('employeesTableBody');
        if (!tbody) return;
        
        tbody.innerHTML = data.map(record => {
            const initial = record.user.charAt(0);
            const statusClass = record.status === 'Activo' ? 'entrada' : record.status === 'Inactivo' ? 'salida' : 'permiso';
            return `
            <tr>
                <td>
                    <div class="user-cell">
                        <div class="avatar-sm">${initial}</div>
                        <div>
                            <div class="user-name-cell">${record.user}</div>
                            <div class="user-id-cell">ID: ${record.id}</div>
                        </div>
                    </div>
                </td>
                <td>${record.dept}</td>
                <td>
                    <span class="pill ${statusClass}">${record.status}</span>
                </td>
                <td>${record.lastAccess}</td>
                <td>
                    <button class="notification-btn" aria-label="Editar empleado" style="margin-right: 8px;">
                        <i data-lucide="edit-2" style="width: 16px; height: 16px;"></i>
                    </button>
                    <button class="notification-btn" aria-label="Eliminar empleado">
                        <i data-lucide="trash-2" style="width: 16px; height: 16px; color: var(--color-red);"></i>
                    </button>
                </td>
            </tr>
        `}).join('');
        
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
    };

    // ==========================================
    // 6. SEARCH FILTER
    // ==========================================
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const filtered = recordsData.filter(record => 
            record.user.toLowerCase().includes(query) ||
            record.device.toLowerCase().includes(query) ||
            record.type.toLowerCase().includes(query) ||
            record.method.toLowerCase().includes(query) ||
            record.id.includes(query)
        );
        renderTable(filtered);
        
        // Update pagination info artificially
        const count = filtered.length;
        document.getElementById('paginationInfo').innerText = count > 0 
            ? `Mostrando 1 a ${count} de ${count} registros`
            : '0 registros';
    });

    const employeeSearchInput = document.getElementById('employeeSearchInput');
    if (employeeSearchInput) {
        employeeSearchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            const filtered = employeesData.filter(record => 
                record.user.toLowerCase().includes(query) ||
                record.dept.toLowerCase().includes(query) ||
                record.status.toLowerCase().includes(query) ||
                record.id.includes(query)
            );
            renderEmployeesTable(filtered);
        });
    }

    // ==========================================
    // 7. MODALS & TOASTS
    // ==========================================
    const openModal = (title, content, actionCallback) => {
        modalTitle.textContent = title;
        modalBody.innerHTML = content;
        
        modalActionBtn.onclick = actionCallback || function() {
            closeModal();
            showToast('Acción completada con éxito', 'success');
        };
        
        modal.classList.add('show');
    };

    const closeModal = () => {
        modal.classList.remove('show');
    };

    modalCloseBtn.addEventListener('click', closeModal);
    modalCancelBtn.addEventListener('click', closeModal);

    const showToast = (message, type = 'info') => {
        const toastContainer = document.getElementById('toastContainer');
        const toast = document.createElement('div');
        toast.className = `toast`;
        
        let icon = '';
        if (type === 'success') {
            toast.style.borderLeftColor = '#10B981';
            icon = '<i data-lucide="check-circle" style="color: #10B981;"></i>';
        } else {
            icon = '<i data-lucide="info" style="color: #0AA6A6;"></i>';
        }

        toast.innerHTML = `${icon} <span>${message}</span>`;
        toastContainer.appendChild(toast);

        // Trigger animation
        setTimeout(() => toast.classList.add('show'), 10);

        // Remove after 3s
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    };

    // ==========================================
    // 8. NAVIGATION ROUTING
    // ==========================================
    const setupNavigation = () => {
        const sidebarItems = document.querySelectorAll('.sidebar__item[data-target], .sidebar__item[data-toggle], .sidebar__submenu-item[data-target]');
        const appViews = document.querySelectorAll('.app-view');

        sidebarItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                
                // Handle Submenu Toggle if present
                const toggleId = item.getAttribute('data-toggle');
                if (toggleId) {
                    const submenu = document.getElementById(toggleId);
                    if (submenu) {
                        submenu.classList.toggle('open');
                        item.classList.toggle('submenu-open');
                    }
                }
                
                // Get target view
                const targetId = item.getAttribute('data-target');
                if (!targetId) return;

                // Update active state in sidebar (exclude settings button if it doesn't navigate)
                if (item.id !== 'openSidebarSettings' && !item.classList.contains('sidebar__submenu-item')) {
                    document.querySelectorAll('.sidebar__item').forEach(el => el.classList.remove('active'));
                    item.classList.add('active');
                } else if (item.classList.contains('sidebar__submenu-item')) {
                    document.querySelectorAll('.sidebar__submenu-item').forEach(el => el.classList.remove('active'));
                    item.classList.add('active');
                    // Also keep parent active
                    const parentItem = item.closest('.sidebar__item-container').querySelector('.sidebar__item');
                    if (parentItem) {
                        document.querySelectorAll('.sidebar__item').forEach(el => el.classList.remove('active'));
                        parentItem.classList.add('active');
                    }
                }

                // Update active state in views
                appViews.forEach(view => {
                    view.classList.remove('active');
                });
                const targetView = document.getElementById(targetId);
                if (targetView) {
                    targetView.classList.add('active');
                    
                    // Re-render charts if the dashboard view is opened
                    if (targetId === 'view-dashboard') {
                        setTimeout(() => {
                            renderLineChart();
                            renderDonutChart();
                        }, 50);
                    }
                }
                
                // On mobile, close sidebar after clicking a link
                if (window.innerWidth <= 768) {
                    document.querySelector('.sidebar').classList.add('collapsed');
                }
            });
        });
    };

    // ==========================================
    // 9. INITIALIZATION
    // ==========================================
    
    // Simulated CSV DOWNLOAD
    const downloadCSV = () => {
        const headers = ["Usuario", "ID", "Dispositivo", "Ubicación", "Tipo", "Fecha", "Método"];
        const rows = recordsData.map(r => [r.user, r.id, r.device, r.location, r.type, r.date, r.method]);
        
        let csvContent = "data:text/csv;charset=utf-8," 
            + headers.join(",") + "\n"
            + rows.map(e => e.join(",")).join("\n");
            
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "registros_bioespart.csv");
        document.body.appendChild(link);
        
        link.click();
        document.body.removeChild(link);
        
        showToast('Archivo CSV descargado correctamente', 'success');
    };

    if (btnExportCSV) {
        btnExportCSV.addEventListener('click', downloadCSV);
    }

    // User Profile Actions
    if (btnAddEmployee) {
        btnAddEmployee.addEventListener('click', () => {
            const formHTML = `
                <form id="addEmployeeForm" novalidate>
                    <div class="form-group" style="margin-bottom: 15px; text-align: left;">
                        <label style="display: block; margin-bottom: 5px; font-weight: 500; font-size: 0.875rem;">Nombre completo <span class="text-danger">*</span></label>
                        <input type="text" id="empName" class="search-input" style="width: 100%; box-sizing: border-box;" placeholder="Ej. Juan Pérez" required>
                    </div>
                    <div class="form-group" style="margin-bottom: 15px; text-align: left;">
                        <label style="display: block; margin-bottom: 5px; font-weight: 500; font-size: 0.875rem;">ID de empleado <span class="text-danger">*</span></label>
                        <input type="text" id="empId" class="search-input" style="width: 100%; box-sizing: border-box;" placeholder="Ej. 1006" required>
                    </div>
                    <div class="form-group" style="margin-bottom: 15px; text-align: left;">
                        <label style="display: block; margin-bottom: 5px; font-weight: 500; font-size: 0.875rem;">Departamento</label>
                        <select class="search-input" style="width: 100%; box-sizing: border-box;">
                            <option>Administración</option>
                            <option>Operaciones</option>
                            <option>Recursos Humanos</option>
                            <option>Ventas</option>
                            <option>Soporte Técnico</option>
                            <option>Producción</option>
                        </select>
                    </div>
                </form>
            `;
            openModal('Agregar nuevo empleado', formHTML, () => {
                const form = document.getElementById('addEmployeeForm');
                const nameInput = document.getElementById('empName');
                const idInput = document.getElementById('empId');
                
                // Clear previous errors
                nameInput.style.borderColor = 'var(--border-color)';
                idInput.style.borderColor = 'var(--border-color)';
                
                let isValid = true;
                
                if (!nameInput.value.trim()) {
                    nameInput.style.borderColor = 'var(--color-red)';
                    isValid = false;
                }
                if (!idInput.value.trim()) {
                    idInput.style.borderColor = 'var(--color-red)';
                    isValid = false;
                }
                
                if (isValid) {
                    closeModal();
                    showToast('Empleado agregado exitosamente', 'success');
                } else {
                    showToast('Por favor completa todos los campos requeridos', 'error');
                }
            });
        });
    }

    btnAdminUser.addEventListener('click', () => {
        const content = `
            <div class="admin-info-modal">
                <div class="admin-info-row">
                    <span class="admin-info-label">Nombre del usuario</span>
                    <span class="admin-info-value">sa</span>
                </div>
                <div class="admin-info-row">
                    <span class="admin-info-label">Rol</span>
                    <span class="admin-info-value">Administrador</span>
                </div>
                <div class="admin-info-row">
                    <span class="admin-info-label">Estado de seguridad</span>
                    <span class="admin-info-value text-danger">Cuenta sin password</span>
                </div>
                <button class="btn-outline" style="width: 100%; margin-top: 16px;">Cambiar contraseña</button>
            </div>
        `;
        openModal('Administrar Cuenta', content);
    });

    // Settings Actions
    const openSidebarSettings = document.getElementById('openSidebarSettings');
    const openDropdownSettings = document.getElementById('openDropdownSettings');

    // ==========================================
    // 6. DEDICATED SETTINGS VIEW LOGIC
    // ==========================================
    if (openDropdownSettings) {
        openDropdownSettings.addEventListener('click', (e) => {
            e.preventDefault();
            userDropdown.classList.remove('show');
            document.querySelector('.sidebar__item[data-target="view-settings"]')?.click();
        });
    }
    
    const themeButtons = document.querySelectorAll('.theme-btn');


    const updateThemeColor = (themeClass, btnActive, storageVal) => {
        document.body.classList.remove('monochromatic-theme', 'amber-theme', 'vintage-theme', 'nature-theme', 'elegant-theme', 'coco-theme', 'crimson-theme', 'bioespart-theme');
        if (themeClass) document.body.classList.add(themeClass);
        
        themeButtons.forEach(btn => btn.classList.remove('active'));
        if (btnActive) btnActive.classList.add('active');
        
        try {
            localStorage.setItem('bioespart_theme', storageVal);
        } catch (e) {
            console.warn('localStorage not available', e);
        }
        
        const legendColor = document.querySelector('.legend-color');
        if (legendColor) {
            if (themeClass === 'monochromatic-theme') legendColor.style.backgroundColor = '#FFFFFF';
            else if (themeClass === 'amber-theme') legendColor.style.backgroundColor = '#FF7A00';
            else if (themeClass === 'vintage-theme') legendColor.style.backgroundColor = '#B59B79';
            else if (themeClass === 'nature-theme') legendColor.style.backgroundColor = '#9FB768';
            else if (themeClass === 'elegant-theme') legendColor.style.backgroundColor = '#84A2D6';
            else if (themeClass === 'coco-theme') legendColor.style.backgroundColor = '#59802C';
            else if (themeClass === 'crimson-theme') legendColor.style.backgroundColor = '#710014';
            else if (themeClass === 'bioespart-theme') legendColor.style.backgroundColor = '#818CF8';
            else legendColor.style.backgroundColor = '#1956e3';
        }
        
        setTimeout(() => {
            renderLineChart();
            renderDonutChart();
        }, 50);
    };

    themeButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const theme = e.target.getAttribute('data-theme');
            if (theme === 'default') updateThemeColor('', e.target, 'light');
            else updateThemeColor(`${theme}-theme`, e.target, theme);
        });
    });

    // Set active button on load
    let currentStorageTheme = 'light';
    try {
        currentStorageTheme = localStorage.getItem('bioespart_theme') || 'light';
    } catch(e) {}
    themeButtons.forEach(btn => {
        if (btn.getAttribute('data-theme') === currentStorageTheme || (currentStorageTheme === 'light' && btn.getAttribute('data-theme') === 'default') || (currentStorageTheme === 'dark' && btn.getAttribute('data-theme') === 'default')) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    // Execute initially
    renderTable(recordsData);
    renderEmployeesTable(employeesData);
    populateDepartments();
    populateDevices();
    populateQuickActions();
    setupNavigation();
    
    // Slight delay for charts to ensure container has dimensions
    setTimeout(() => {
        renderLineChart();
        renderDonutChart();
        animateCounters();
    }, 100);

    // Redraw line chart on window resize
    window.addEventListener('resize', () => {
        renderLineChart();
    });

    // ==========================================
    // 10. ADMINISTRAR PERSONAL (SUBMENUS LOGIC)
    // ==========================================

    // Terminal Commands
    window.simulateTerminalCommand = function(actionText) {
        const consoleEl = document.getElementById('terminalConsole');
        if (!consoleEl) return;
        
        const deviceSelect = document.getElementById('terminalSelect');
        const deviceName = deviceSelect ? deviceSelect.options[deviceSelect.selectedIndex].text : 'Dispositivo';

        // Add new command line
        const newLine = document.createElement('div');
        newLine.style.color = '#fff';
        newLine.innerHTML = `> [${new Date().toLocaleTimeString()}] Ejecutando en ${deviceName}...<br>> ${actionText}`;
        consoleEl.appendChild(newLine);
        
        // Scroll to bottom
        consoleEl.scrollTop = consoleEl.scrollHeight;

        // Simulate response
        setTimeout(() => {
            const responseLine = document.createElement('div');
            responseLine.style.color = '#10b981'; // Green
            responseLine.style.marginTop = '4px';
            responseLine.style.marginBottom = '12px';
            responseLine.innerHTML = `✓ Operación completada con éxito.`;
            consoleEl.appendChild(responseLine);
            consoleEl.scrollTop = consoleEl.scrollHeight;
            
            showToast('Comando enviado correctamente', 'success');
        }, 1500);
    };

    // Download Records (Red Sincronization)
    const btnDownloadRecords = document.getElementById('btnDownloadRecords');
    if (btnDownloadRecords) {
        btnDownloadRecords.addEventListener('click', () => {
            const container = document.getElementById('downloadProgressContainer');
            const bar = document.getElementById('downloadProgressBar');
            const percentage = document.getElementById('downloadPercentage');
            const statusText = document.getElementById('downloadStatusText');
            
            if (!container || !bar) return;
            
            btnDownloadRecords.disabled = true;
            container.style.display = 'block';
            bar.style.width = '0%';
            percentage.textContent = '0%';
            statusText.textContent = 'Conectando con terminales...';
            
            let progress = 0;
            const interval = setInterval(() => {
                progress += Math.random() * 15;
                if (progress > 100) progress = 100;
                
                bar.style.width = `${progress}%`;
                percentage.textContent = `${Math.floor(progress)}%`;
                
                if (progress > 30 && progress < 60) {
                    statusText.textContent = 'Descargando huellas y registros...';
                } else if (progress >= 60 && progress < 99) {
                    statusText.textContent = 'Procesando datos en la base local...';
                }
                
                if (progress === 100) {
                    clearInterval(interval);
                    statusText.textContent = '¡Descarga completada! 42 registros nuevos.';
                    statusText.style.color = 'var(--color-green)';
                    showToast('Sincronización terminada', 'success');
                    
                    setTimeout(() => {
                        btnDownloadRecords.disabled = false;
                        container.style.display = 'none';
                        statusText.style.color = 'inherit';
                    }, 4000);
                }
            }, 300);
        });
    }

    // USB Upload
    const usbFileInput = document.getElementById('usbFileInput');
    const usbDropZone = document.getElementById('usbDropZone');
    const usbFilePreview = document.getElementById('usbFilePreview');
    const usbFileName = document.getElementById('usbFileName');
    const usbFileSize = document.getElementById('usbFileSize');

    if (usbFileInput && usbDropZone) {
        // Handle drag and drop
        ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
            usbDropZone.addEventListener(eventName, preventDefaults, false);
        });
        function preventDefaults(e) { e.preventDefault(); e.stopPropagation(); }

        ['dragenter', 'dragover'].forEach(eventName => {
            usbDropZone.addEventListener(eventName, () => usbDropZone.style.borderColor = 'var(--color-primary)', false);
        });
        ['dragleave', 'drop'].forEach(eventName => {
            usbDropZone.addEventListener(eventName, () => usbDropZone.style.borderColor = 'var(--border-color)', false);
        });

        usbDropZone.addEventListener('drop', (e) => {
            const dt = e.dataTransfer;
            const files = dt.files;
            handleUsbFiles(files);
        });

        usbFileInput.addEventListener('change', function() {
            handleUsbFiles(this.files);
        });

        function handleUsbFiles(files) {
            if (files.length > 0) {
                const file = files[0];
                usbFileName.textContent = file.name;
                usbFileSize.textContent = (file.size / 1024).toFixed(1) + ' KB';
                usbDropZone.style.display = 'none';
                usbFilePreview.style.display = 'flex';
            }
        }
    }

    window.simulateUsbUpload = function() {
        showToast('Procesando archivo DAT...', 'info');
        setTimeout(() => {
            showToast('Archivo procesado. Se importaron 18 registros.', 'success');
            if (usbDropZone && usbFilePreview) {
                usbFilePreview.style.display = 'none';
                usbDropZone.style.display = 'block';
            }
            if (usbFileInput) usbFileInput.value = '';
        }, 1500);
    };

    // Initialize all lucide icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
});
