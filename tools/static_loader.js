  <script>
    /*************************************************************************
     * TRANG XEM CÔNG KHAI (chỉ xem, không cần đăng nhập)
     * Dữ liệu là bản sao từ app gốc, lưu trong data.json, tự tải lại mỗi 5 phút.
     *************************************************************************/
    function clean(v) {
      if (typeof v === 'string') return v.replace(/</g, '‹').replace(/>/g, '›');
      if (Array.isArray(v)) return v.map(clean);
      if (v && typeof v === 'object') { const o = {}; Object.entries(v).forEach(([k, x]) => { o[k] = clean(x); }); return o; }
      return v;
    }
    const ID_OK = /^[A-Za-z0-9_.:@+-]{1,120}$/;
    const DATE_OK = /^\d{4}-\d{2}-\d{2}$/;
    // Ẩn cột Tổng ca / Giờ chuẩn / Tổng OT trong bảng tổng hợp theo xe
    document.head.insertAdjacentHTML('beforeend', '<style>#summaryTableBody td:nth-child(n+3), table:has(#summaryTableBody) th:nth-child(n+3){display:none}</style>');
    // Đưa bảng lịch xe (kèm chú thích) lên đầu trang, ngay dưới thanh tiêu đề
    (function moveScheduleToTop() {
      const main = document.querySelector('main');
      const matrix = document.getElementById('matrixHeader').closest('section');
      const legend = matrix.previousElementSibling && matrix.previousElementSibling.tagName === 'SECTION' ? matrix.previousElementSibling : null;
      main.prepend(matrix);
      if (legend) matrix.after(legend);
    })();
    // Mở đúng tháng hiện tại
    { const n = new Date(); state.year = n.getFullYear(); state.month = n.getMonth() + 1; }
    // Cuộn ngang tới cột HÔM NAY (chỉ lần đầu mở trang)
    let scrolledToToday = false;
    function scrollToToday() {
      const th = [...document.querySelectorAll('#matrixHeader th')].find(t => t.textContent.includes('HÔM NAY'));
      if (!th) return;
      const box = th.closest('.overflow-x-auto');
      const sticky = document.querySelector('#matrixHeader th.sticky-col');
      box.scrollLeft += th.getBoundingClientRect().left - (sticky ? sticky.getBoundingClientRect().right : box.getBoundingClientRect().left);
      scrolledToToday = true;
    }
    openShiftModal = function () {};
    openEquipmentModal = function () {};
    saveAllData = function () {};
    ['btnAddEquipment', 'btnResetDemo', 'btnBulkSchedule', 'btnCopyViewLink'].forEach(id => document.getElementById(id)?.remove());
    const _renderAll = renderAll;
    renderAll = function () {
      _renderAll();
      document.querySelectorAll('[data-edit-eq],[data-del-eq]').forEach(b => b.remove());
      document.querySelectorAll('[data-date][data-eq]').forEach(b => { b.style.cursor = 'default'; });
    };
    function setStatus(kind, text) {
      document.getElementById('syncDot').className = 'w-2 h-2 rounded-full shrink-0 ' + (kind === 'ok' ? 'bg-emerald-400' : kind === 'err' ? 'bg-rose-400' : 'bg-sky-400 animate-pulse');
      document.getElementById('syncText').textContent = text;
    }
    document.getElementById('footerNote') && (document.getElementById('footerNote').textContent = '');
    document.querySelector('footer').textContent = 'Trang chỉ xem lịch xe • Dữ liệu sao chép từ bảng gốc và tự cập nhật định kỳ.';
    document.getElementById('btnExportCsv').addEventListener('click', () => {
      const csv = buildCsv();
      if (!csv) return;
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
      a.download = `Bang_Ca_Thiet_Bi_SangChieu_T${pad2(state.month)}_${state.year}.csv`;
      document.body.appendChild(a); a.click(); a.remove();
    });
    let lastStamp = '';
    async function loadData() {
      try {
        const r = await fetch('data.json?t=' + Date.now(), { cache: 'no-store' });
        if (!r.ok) throw new Error('HTTP ' + r.status);
        const j = await r.json();
        if (j.updatedAt === lastStamp) return;
        lastStamp = j.updatedAt;
        state.equipments = (j.equipments || []).filter(e => e && ID_OK.test(e.id)).map(clean);
        state.shifts = {};
        Object.entries(j.shifts || {}).forEach(([k, v]) => {
          const [d, id] = k.split('|');
          if (DATE_OK.test(d || '') && ID_OK.test(id || '')) state.shifts[k] = normalizeShift(clean(v));
        });
        renderAll();
        if (!scrolledToToday) requestAnimationFrame(scrollToToday);
        const t = new Date(j.updatedAt);
        setStatus('ok', 'Chỉ xem • cập nhật ' + t.toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' }));
      } catch (e) {
        setStatus('err', 'Không tải được dữ liệu, thử lại sau');
      }
    }
    setStatus('busy', 'Đang tải lịch xe...');
    loadData();
    setInterval(() => { if (!document.hidden) loadData(); }, 5 * 60 * 1000);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) loadData(); });
  </script>
