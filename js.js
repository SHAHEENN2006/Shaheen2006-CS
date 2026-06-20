
        let masterDataset = [];
        let filteredDataset = [];
        let currentPage = 1;
        const recordsPerPage = 8;
        let signatureClickCount = 0;
        let lastClickTime = 0;
        let systemLanguage = 'en'; 
        let hasAdminPrivileges = false; // التحقق من الصلاحيات الكاملة

        window.addEventListener('DOMContentLoaded', () => {
            lucide.createIcons();
        });

        // التحقق من صحة الكود السري المشروط عند شاشة الحماية والولوج
        function verifyGateCredentials() {
            const secretKey = document.getElementById('gate-password-input').value;
            const errorPayload = document.getElementById('gate-error-payload');

            if (secretKey === "20253343") {
                hasAdminPrivileges = true;
                errorPayload.classList.add('hidden');
                document.getElementById('security-gate-overlay').classList.add('hidden');
                
                // تحديث الشارات وأزرار التحكم لتصبح فعالة
                const badge = document.getElementById('session-badge');
                badge.innerText = "ADMIN PRIVILEGES";
                badge.className = "px-2 py-0.5 text-[10px] font-orbitron font-bold tracking-widest bg-cyan-500/10 border border-cyan-500/30 rounded text-cyan-500";
                
                const uploadBtn = document.getElementById('main-upload-btn');
                uploadBtn.disabled = false;
                uploadBtn.className = "flex items-center gap-2 bg-gradient-to-r from-cyan-600 to-cyan-500 hover:from-cyan-500 hover:to-cyan-400 text-slate-950 font-bold px-4 py-2.5 rounded-xl transition shadow-lg text-xs cursor-pointer";
                
                const sandboxBtn = document.getElementById('main-sandbox-btn');
                sandboxBtn.disabled = false;
                sandboxBtn.className = "flex items-center gap-2 bg-slate-900 text-slate-300 border border-slate-800 hover:bg-slate-800 font-medium px-4 py-2.5 rounded-xl transition text-xs cursor-pointer";

                // استدعاء شاشة التحميل السينمائية فوراً بعد النجاح لإضافة الحماس والـ Suspense
                triggerCinematicBootSequence();
            } else {
                errorPayload.classList.remove('hidden');
            }
        }

        // الدخول الفوري بوضعية مشاهد فقط مع الإبقاء على الأزرار معطلة كلياً
        function bypassAsObserver() {
            document.getElementById('security-gate-overlay').classList.add('hidden');
            triggerCinematicBootSequence();
        }

        // تفعيل شاشة التحميل السينمائية المثيرة
        function triggerCinematicBootSequence() {
            const loader = document.getElementById('loading-screen');
            loader.classList.remove('hidden');
            
            const bar = document.getElementById('progress-bar');
            const percentText = document.getElementById('progress-percent');
            const statusText = document.getElementById('loading-status');

            const stages = ["DECRYPTING SECURE CHANNELS", "SYNCHRONIZING HTML MATRIX", "AUTHORIZING INTERFACE LAYERS", "COMPLETE"];
            let progress = 0;

            const interval = setInterval(() => {
                if (progress < 100) {
                    progress += Math.floor(Math.random() * 4) + 2;
                    if (progress > 100) progress = 100;
                    bar.style.width = `${progress}%`;
                    percentText.innerText = `${progress}%`;
                    statusText.innerText = stages[Math.floor((progress/101) * stages.length)];
                } else {
                    clearInterval(interval);
                    setTimeout(() => {
                        loader.classList.add('opacity-0', 'pointer-events-none');
                        const ui = document.getElementById('dashboard-ui');
                        ui.classList.remove('hidden');
                        setTimeout(() => ui.classList.add('opacity-100'), 50);
                    }, 400);
                }
            }, 20);
        }

        // الترجمة الفورية المدمجة بالنظام
        function toggleSystemLanguage() {
            systemLanguage = systemLanguage === 'en' ? 'ar' : 'en';
            document.getElementById('lang-btn-text').innerText = systemLanguage === 'en' ? 'العربية' : 'English';
            
            const htmlNode = document.getElementById('app-html');
            htmlNode.setAttribute('dir', systemLanguage === 'ar' ? 'rtl' : 'ltr');

            const translatableElements = document.querySelectorAll('[data-en]');
            translatableElements.forEach(el => {
                el.innerText = systemLanguage === 'en' ? el.getAttribute('data-en') : el.getAttribute('data-ar');
            });

            const searchInput = document.getElementById('search-query');
            searchInput.placeholder = systemLanguage === 'ar' ? "بحث بالاسم، الجامعة، أو الهاتف..." : "Search by name, university, phone...";

            executeDataFiltering();
        }

        // استيراد ومعالجة ملف الإكسل المرفوع فورا لتشغيل لوحة التحكم بناء عليه
        function handleFileImport(event) {
            if(!hasAdminPrivileges) return;
            const file = event.target.files[0];
            if (!file) return;

            const reader = new FileReader();
            reader.onload = function(e) {
                const data = new Uint8Array(e.target.result);
                const workbook = XLSX.read(data, { type: 'array' });
                const worksheet = workbook.Sheets[workbook.SheetNames[0]];
                const rawJson = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
                
                if(rawJson.length < 2) return;
                const dataRows = rawJson.slice(1);

                masterDataset = dataRows.map((row, index) => ({
                    id: `INC-2026-${1000 + index}`,
                    arabicName: row[0] || "No Name Registered",
                    age: row[1] || "N/A",
                    phone: row[2] || "N/A",
                    nationalId: row[3] || "N/A",
                    email: row[4] || "N/A",
                    qualification: row[5] || "N/A",
                    university: row[6] || "N/A",
                    knowAboutInca: row[7] || "No Entry Recorded",
                    knowAboutRound: row[8] || "No Entry Recorded",
                    appliedBefore: row[9] || "No",
                    innovativeIdea: row[10] || "No project concept outlined",
                    status: "Pending"
                }));

                currentPage = 1;
                executeDataFiltering();
            };
            reader.readAsArrayBuffer(file);
        }

        function generateDemoData() {
            if(!hasAdminPrivileges) return;
            const sampleUniversities = ["Cairo University", "Ain Shams University", "Mansoura University"];
            const names = ["Ahmed Mohamed Ali", "Sarah Mahmoud Hassan", "Karim Mostafa Khaled", "Mariam Ibrahim Awad"];
            
            masterDataset = Array.from({ length: 12 }).map((_, i) => ({
                id: `INC-2026-${1001 + i}`,
                arabicName: names[i % names.length],
                age: 21 + (i % 3),
                phone: `012${Math.floor(10000000 + Math.random() * 90000000)}`,
                nationalId: `3030201120${Math.floor(1000 + Math.random() * 9000)}`,
                email: `applicant.${i+1}@gmail.com`,
                qualification: "B.Sc. Computer Engineering",
                university: sampleUniversities[i % sampleUniversities.length],
                knowAboutInca: "A high-tech digital transformation capability initiative workspace hub.",
                knowAboutRound: "Comprehensive core specialized UI development and state engines integration.",
                appliedBefore: i % 3 === 0 ? "Yes" : "No",
                innovativeIdea: i % 2 === 0 ? "An automated data processing pipeline dashboard infrastructure." : "No explicit concept structured yet.",
                status: i % 3 === 0 ? "Accepted" : (i % 4 === 0 ? "Rejected" : "Pending")
            }));

            currentPage = 1;
            executeDataFiltering();
        }

        function executeDataFiltering() {
            const query = document.getElementById('search-query').value.toLowerCase();
            const filterStatus = document.getElementById('filter-status').value;

            filteredDataset = masterDataset.filter(item => {
                const matchesQuery = item.arabicName.toLowerCase().includes(query) || 
                                     item.university.toLowerCase().includes(query) || 
                                     item.phone.includes(query);
                const matchesStatus = filterStatus === "ALL" || item.status === filterStatus;
                return matchesQuery && matchesStatus;
            });

            calculateMetrics();
            renderTableRecords();
            updateDeveloperPanelLists();
        }

        function calculateMetrics() {
            const total = masterDataset.length;
            document.getElementById('stat-total').innerText = String(total).padStart(2, '0');
            document.getElementById('stat-pending').innerText = String(masterDataset.filter(d => d.status === "Pending").length).padStart(2, '0');
            document.getElementById('stat-accepted').innerText = String(masterDataset.filter(d => d.status === "Accepted").length).padStart(2, '0');
            document.getElementById('stat-rejected').innerText = String(masterDataset.filter(d => d.status === "Rejected").length).padStart(2, '0');
        }

        function renderTableRecords() {
            const tbody = document.getElementById('applicant-rows');
            tbody.innerHTML = "";

            if (filteredDataset.length === 0) {
                const placeholderCell = document.getElementById('table-placeholder-cell');
                const textAttr = placeholderCell ? (systemLanguage === 'en' ? 'Please upload an exported data sheet to view configurations.' : 'برجاء رفع ملف البيانات الأساسي لعرض السجلات وتحليلها.') : '';
                tbody.innerHTML = `<tr><td colspan="6" class="px-6 py-12 text-center text-slate-400">${textAttr}</td></tr>`;
                updatePaginationControls(0);
                return;
            }

            const startIndex = (currentPage - 1) * recordsPerPage;
            const endIndex = Math.min(startIndex + recordsPerPage, filteredDataset.length);
            const paginatedSlice = filteredDataset.slice(startIndex, endIndex);

            paginatedSlice.forEach(applicant => {
                let badgeText = applicant.status.toUpperCase();
                let badgeClass = "bg-amber-500/10 text-amber-500 border-amber-500/20";
                
                if (applicant.status === "Accepted") badgeClass = "bg-emerald-500/10 text-emerald-500 border-emerald-500/20";
                if (applicant.status === "Rejected") badgeClass = "bg-rose-500/10 text-rose-500 border-rose-500/20";

                if(systemLanguage === 'ar') {
                    if (applicant.status === "Pending") badgeText = "قيد المراجعة";
                    if (applicant.status === "Accepted") badgeText = "مقبول";
                    if (applicant.status === "Rejected") badgeText = "مرفوض";
                }

                const hasIdea = applicant.innovativeIdea && !applicant.innovativeIdea.includes("No explicit") && !applicant.innovativeIdea.includes("لا يوجد");
                const ideaBadge = hasIdea ? `<span class="text-violet-400 font-bold">✔</span>` : `<span class="text-slate-600">-</span>`;

                // تعطيل أو تفعيل أزرار التحكم الفوري بناء على حالة المسؤول لحماية العمليات الهامة
                const actionsDisabledAttr = hasAdminPrivileges ? "" : "disabled opacity-40 cursor-not-allowed";

                const row = document.createElement('tr');
                row.className = "hover:bg-slate-900/40 transition";
                row.innerHTML = `
                    <td class="px-6 py-4 font-cairo font-bold text-white text-right">${applicant.arabicName}</td>
                    <td class="px-6 py-4">
                        <div class="flex flex-col">
                            <span class="text-slate-300 font-medium">${applicant.email}</span>
                            <span class="text-xs text-slate-500 mt-0.5 font-orbitron">${applicant.phone}</span>
                        </div>
                    </td>
                    <td class="px-6 py-4">
                        <div class="flex flex-col">
                            <span class="text-slate-300">${applicant.qualification}</span>
                            <span class="text-xs text-slate-500 mt-0.5">${applicant.university}</span>
                        </div>
                    </td>
                    <td class="px-6 py-4 text-center">${ideaBadge}</td>
                    <td class="px-6 py-4 text-center">
                        <span class="px-2.5 py-1 text-[11px] font-semibold rounded-lg border ${badgeClass}">${badgeText}</span>
                    </td>
                    <td class="px-6 py-4 text-right">
                        <div class="flex items-center justify-end gap-1.5">
                            <button onclick="openModal('${applicant.id}')" class="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-cyan-400 transition cursor-pointer"><i data-lucide="eye" class="w-3.5 h-3.5"></i></button>
                            <button ${actionsDisabledAttr} onclick="updateApplicantStatus('${applicant.id}', 'Accepted')" class="p-2 rounded-lg bg-emerald-950/40 text-emerald-500 border border-emerald-500/20 hover:scale-105 transition cursor-pointer"><i data-lucide="check" class="w-3.5 h-3.5"></i></button>
                            <button ${actionsDisabledAttr} onclick="updateApplicantStatus('${applicant.id}', 'Rejected')" class="p-2 rounded-lg bg-rose-950/40 text-rose-500 border border-rose-500/20 hover:scale-105 transition cursor-pointer"><i data-lucide="x" class="w-3.5 h-3.5"></i></button>
                        </div>
                    </td>
                `;
                tbody.appendChild(row);
            });

            lucide.createIcons();
            updatePaginationControls(filteredDataset.length);
        }

        function updatePaginationControls(totalRecords) {
            const startIndex = totalRecords === 0 ? 0 : (currentPage - 1) * recordsPerPage + 1;
            const endIndex = Math.min(currentPage * recordsPerPage, totalRecords);
            
            if(systemLanguage === 'en') {
                document.getElementById('pagination-metrics').innerText = `Displaying ${startIndex} - ${endIndex} of ${totalRecords}`;
            } else {
                document.getElementById('pagination-metrics').innerText = `عرض عناصر: ${startIndex} - ${endIndex} من أصل ${totalRecords}`;
            }
            
            document.getElementById('btn-prev').disabled = currentPage === 1;
            document.getElementById('btn-next').disabled = currentPage * recordsPerPage >= totalRecords || totalRecords === 0;
            document.getElementById('page-num').innerText = currentPage;
        }

        function changePage(direction) {
            currentPage += direction;
            renderTableRecords();
        }

        function updateApplicantStatus(id, newStatus) {
            if(!hasAdminPrivileges) return;
            const index = masterDataset.findIndex(item => item.id === id);
            if (index !== -1) {
                masterDataset[index].status = newStatus;
                executeDataFiltering();
            }
        }

        function openModal(id) {
            const applicant = masterDataset.find(item => item.id === id);
            if (!applicant) return;

            document.getElementById('modal-name').innerText = applicant.arabicName;
            document.getElementById('modal-meta').innerText = `ID: ${applicant.id} | PHONE: ${applicant.phone}`;
            document.getElementById('modal-knowledge-inca').innerText = applicant.knowAboutInca;
            document.getElementById('modal-knowledge-round').innerText = applicant.knowAboutRound;
            document.getElementById('modal-project').innerText = applicant.innovativeIdea;

            const modal = document.getElementById('details-modal');
            modal.classList.remove('hidden');
            setTimeout(() => {
                modal.classList.remove('opacity-0');
                modal.firstElementChild.classList.remove('scale-95');
            }, 50);
        }

        function closeModal() {
            const modal = document.getElementById('details-modal');
            modal.classList.add('opacity-0');
            modal.firstElementChild.classList.add('scale-95');
            setTimeout(() => modal.classList.add('hidden'), 300);
        }

        // إتاحة الدخول المباشر إلى لوحة المطور عبر الطلب بكلمة المرور الحصرية الافتراضية المحددة
        function registerSignatureClick() {
            const currentTime = new Date().getTime();
            if (currentTime - lastClickTime < 500) {
                signatureClickCount++;
            } else {
                signatureClickCount = 1;
            }
            lastClickTime = currentTime;

            if (signatureClickCount === 3) {
                signatureClickCount = 0;
                
                const userPassword = prompt(systemLanguage === 'en' ? "ENTER AUTHENTICATION SECURITY PASSWORD KEY:" : "أدخل كلمة المرور الأمنية لتفعيل لوحة المطور:");
                if (userPassword === "20253343") {
                    toggleDevPanel(true);
                } else {
                    alert(systemLanguage === 'en' ? "ACCESS DENIED: INVALID KEY." : "تم رفض الوصول: المفتاح غير صحيح.");
                }
            }
        }

        function toggleDevPanel(show) {
            const panel = document.getElementById('developer-panel');
            if (show) {
                panel.classList.remove('hidden');
                setTimeout(() => {
                    panel.classList.remove('translate-y-4', 'opacity-0');
                    panel.scrollIntoView({ behavior: 'smooth' });
                }, 50);
            } else {
                panel.classList.add('translate-y-4', 'opacity-0');
                setTimeout(() => panel.classList.add('hidden'), 500);
            }
        }

        function updateDeveloperPanelLists() {
            const acceptedList = document.getElementById('dev-accepted-list');
            const rejectedList = document.getElementById('dev-rejected-list');

            const acceptedItems = masterDataset.filter(d => d.status === "Accepted");
            const rejectedItems = masterDataset.filter(d => d.status === "Rejected");

            const noDataMsg = systemLanguage === 'en' ? 'No logging records found.' : 'لا يوجد سجلات محفوظة حالياً.';
            const viewText = systemLanguage === 'en' ? 'View Intel' : 'مشاهدة التفاصيل';

            acceptedList.innerHTML = acceptedItems.length === 0 ? `<p class="italic text-slate-500">${noDataMsg}</p>` : '';
            acceptedItems.forEach(item => {
                acceptedList.innerHTML += `
                    <div class="p-2 bg-slate-900/80 rounded border border-slate-800 flex justify-between items-center gap-2">
                        <span class="font-cairo font-bold text-slate-300 truncate">${item.arabicName}</span>
                        <button onclick="openModal('${item.id}')" class="text-xs text-cyan-400 font-medium hover:underline shrink-0">${viewText}</button>
                    </div>`;
            });

            rejectedList.innerHTML = rejectedItems.length === 0 ? `<p class="italic text-slate-500">${noDataMsg}</p>` : '';
            rejectedItems.forEach(item => {
                rejectedList.innerHTML += `
                    <div class="p-2 bg-slate-900/80 rounded border border-slate-800 flex justify-between items-center gap-2">
                        <span class="font-cairo font-bold text-slate-300 truncate">${item.arabicName}</span>
                        <button onclick="openModal('${item.id}')" class="text-xs text-cyan-400 font-medium hover:underline shrink-0">${viewText}</button>
                    </div>`;
            });
        }

        function exportSheetSpecific(statusTarget) {
            const datasetSubset = masterDataset.filter(item => item.status === statusTarget);
            if (datasetSubset.length === 0) {
                alert(`No data available for export under criteria [${statusTarget}].`);
                return;
            }

            const formattedData = datasetSubset.map(item => ({
                "Applicant ID": item.id,
                "Arabic Name": item.arabicName,
                "Phone Number": item.phone,
                "Gmail Address": item.email,
                "Educational Qualification": item.qualification,
                "School / University": item.university,
                "Innovative Project Concept": item.innovativeIdea,
                "System Status": item.status
            }));

            const worksheet = XLSX.utils.json_to_sheet(formattedData);
            const workbook = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(workbook, worksheet, `${statusTarget} Pipeline`);
            XLSX.writeFile(workbook, `INCA_TECH_${statusTarget.toUpperCase()}_REPORT_2026.xlsx`);
        }
 