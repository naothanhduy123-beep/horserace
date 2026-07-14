/* ═══════════════════════════════════════════
   GallopTrack — app.js
   ═══════════════════════════════════════════ */

/* ──────────────────────────────────────────
   ROLE DEFINITIONS  (nav structure per role)
   ────────────────────────────────────────── */
const ROLES = {
  'Admin': {
    avatar: 'AD', name: 'Nguyễn Admin', label: 'Administrator',
    nav: [
      { section: 'Tổng quan', items: [
        { id: 'admin-dashboard',     icon: 'fa-chart-pie',         label: 'Dashboard' },
      ]},
      { section: 'Quản lý người dùng', items: [
        { id: 'admin-users',         icon: 'fa-users',             label: 'Tài khoản người dùng' },
        { id: 'admin-roles',         icon: 'fa-shield-alt',        label: 'Phân quyền Role' },
      ]},
      { section: 'Giải đấu', items: [
        { id: 'admin-tournaments',   icon: 'fa-trophy',            label: 'Thông tin giải đấu' },
        { id: 'admin-schedule',      icon: 'fa-calendar-alt',      label: 'Lập lịch thi đấu' },
        { id: 'admin-races',         icon: 'fa-flag-checkered',    label: 'Sắp xếp cuộc đua' },
        { id: 'admin-registrations', icon: 'fa-clipboard-check',   label: 'Duyệt đăng ký' },
      ]},
      { section: 'Vận hành', items: [
        { id: 'admin-horses',        icon: 'fa-horse',             label: 'Danh sách ngựa' },
        { id: 'admin-jockeys',       icon: 'fa-user-tie',          label: 'Danh sách Jockey' },
        { id: 'admin-referees',      icon: 'fa-balance-scale',     label: 'Phân công trọng tài' },
        { id: 'admin-results',       icon: 'fa-medal',             label: 'Công bố kết quả' },
        { id: 'admin-predictions',   icon: 'fa-dice',              label: 'Quản lý dự đoán' },
      ]},
    ]
  },

  'Horse Owner': {
    avatar: 'HO', name: 'Trần Văn Chủ', label: 'Horse Owner',
    nav: [
      { section: 'Tổng quan', items: [
        { id: 'owner-dashboard',     icon: 'fa-home',              label: 'Dashboard' },
      ]},
      { section: 'Quản lý ngựa', items: [
        { id: 'owner-horses',        icon: 'fa-horse',             label: 'Thông tin ngựa' },
        { id: 'owner-register',      icon: 'fa-plus-circle',       label: 'Đăng ký ngựa tham gia' },
      ]},
      { section: 'Jockey', items: [
        { id: 'owner-jockeys',       icon: 'fa-user-tie',          label: 'Thuê / Chọn Jockey' },
        { id: 'owner-jockey-list',   icon: 'fa-list',              label: 'Danh sách Jockey của ngựa' },
      ]},
      { section: 'Thi đấu', items: [
        { id: 'owner-schedule',      icon: 'fa-calendar-alt',      label: 'Lịch thi đấu' },
        { id: 'owner-race-confirm',  icon: 'fa-check-double',      label: 'Xác nhận tham gia cuộc đua' },
        { id: 'owner-race-info',     icon: 'fa-info-circle',       label: 'Thông tin cuộc đua' },
      ]},
      { section: 'Kết quả', items: [
        { id: 'owner-results',       icon: 'fa-medal',             label: 'Kết quả & Bảng xếp hạng' },
        { id: 'owner-prizes',        icon: 'fa-coins',             label: 'Tiền thưởng' },
      ]},
    ]
  },

  'Jockey': {
    avatar: 'JK', name: 'Lê Minh Kỵ', label: 'Jockey',
    nav: [
      { section: 'Tổng quan', items: [
        { id: 'jockey-dashboard',    icon: 'fa-home',              label: 'Dashboard' },
      ]},
      { section: 'Lời mời', items: [
        { id: 'jockey-invites',      icon: 'fa-envelope-open-text',label: 'Lời mời từ chủ ngựa' },
        { id: 'jockey-confirm',      icon: 'fa-check-circle',      label: 'Xác nhận / Từ chối tham gia' },
      ]},
      { section: 'Cuộc đua', items: [
        { id: 'jockey-races',        icon: 'fa-flag',              label: 'Cuộc đua được phân công' },
        { id: 'jockey-schedule',     icon: 'fa-calendar-alt',      label: 'Lịch thi đấu' },
      ]},
      { section: 'Thành tích', items: [
        { id: 'jockey-results',      icon: 'fa-medal',             label: 'Kết quả cá nhân' },
        { id: 'jockey-ranking',      icon: 'fa-list-ol',           label: 'Bảng xếp hạng' },
      ]},
    ]
  },

  'Race Referee': {
    avatar: 'RR', name: 'Phạm Thị Trọng', label: 'Race Referee',
    nav: [
      { section: 'Tổng quan', items: [
        { id: 'ref-dashboard',       icon: 'fa-home',              label: 'Dashboard' },
      ]},
      { section: 'Trước cuộc đua', items: [
        { id: 'ref-verify',          icon: 'fa-search',            label: 'Kiểm tra thông tin ngựa' },
      ]},
      { section: 'Trong cuộc đua', items: [
        { id: 'ref-live',            icon: 'fa-broadcast-tower',   label: 'Theo dõi cuộc đua' },
        { id: 'ref-violations',      icon: 'fa-exclamation-triangle', label: 'Ghi nhận & Xử lý vi phạm' },
      ]},
      { section: 'Sau cuộc đua', items: [
        { id: 'ref-confirm',         icon: 'fa-check-circle',      label: 'Xác nhận kết quả' },
        { id: 'ref-report',          icon: 'fa-file-alt',          label: 'Lập biên bản thi đấu' },
      ]},
    ]
  },

  'Spectator': {
    avatar: 'SP', name: 'Vũ Thị Khán', label: 'Spectator',
    nav: [
      { section: 'Khám phá', items: [
        { id: 'spec-dashboard',      icon: 'fa-home',              label: 'Trang chủ' },
        { id: 'spec-tournament',     icon: 'fa-trophy',            label: 'Thông tin giải & Lịch đua' },
        { id: 'spec-live',           icon: 'fa-broadcast-tower',   label: 'Theo dõi trực tiếp' },
        { id: 'spec-ranking',        icon: 'fa-list-ol',           label: 'Bảng xếp hạng' },
      ]},
      { section: 'Tương tác', items: [
        { id: 'spec-predict',        icon: 'fa-dice',              label: 'Dự đoán kết quả' },
        { id: 'spec-my-predictions', icon: 'fa-history',           label: 'Dự đoán của tôi' },
        { id: 'spec-prizes',         icon: 'fa-gift',              label: 'Thưởng dự đoán' },
      ]},
    ]
  }
};

/* ──────────────────────────────────────────
   PAGE CONTENT BUILDERS
   ────────────────────────────────────────── */

/* ── Shared helpers ── */
function heroHTML(badge, title, subtitle, stats) {
  const statsHTML = stats.map(s => `
    <div class="hero-stat">
      <span class="val">${s.val}</span>
      <span class="lbl">${s.lbl}</span>
    </div>`).join('');
  return `
    <div class="hero-banner">
      <div class="track-lines"></div>
      <div class="hero-badge">${badge}</div>
      <h1>${title}</h1>
      <p>${subtitle}</p>
      <div class="hero-stats">${statsHTML}</div>
    </div>`;
}

function statCardHTML(iconClass, colorClass, value, label, trend) {
  return `
    <div class="stat-card">
      ${trend ? `<span class="sc-trend ${trend.dir === 'up' ? 'trend-up' : 'trend-down'}">${trend.dir === 'up' ? '▲' : '▼'} ${trend.val}</span>` : ''}
      <div class="sc-icon ${colorClass}"><i class="fa ${iconClass}"></i></div>
      <span class="sc-val">${value}</span>
      <span class="sc-lbl">${label}</span>
    </div>`;
}

function badgeHTML(text, type) {
  return `<span class="badge badge-${type}">${text}</span>`;
}

function stubPage(name) {
  return `
    <div class="section-title">${name}</div>
    <div class="panel">
      <div style="padding:60px;text-align:center">
        <div style="font-size:48px;margin-bottom:16px">🚧</div>
        <div style="font-family:'Playfair Display',serif;font-size:20px;color:var(--cream);margin-bottom:8px">${name}</div>
        <div style="font-size:14px;color:var(--gray);margin-bottom:20px">
          Tính năng này sẽ được hoàn thiện trong phiên bản chính thức.
        </div>
        <button class="btn btn-outline" onclick="toast('📋 ${name} — đang phát triển')">
          <i class="fa fa-info-circle"></i> Tìm hiểu thêm
        </button>
      </div>
    </div>`;
}

/* ══════════════════════════════════════
   ADMIN PAGES
   ══════════════════════════════════════ */

/* Admin — Dashboard
   Chức năng: Quản lý tài khoản người dùng, Phân quyền, Quản lý giải đấu,
              Duyệt đăng ký, Quản lý ngựa/jockey, Phân công trọng tài,
              Công bố kết quả, Quản lý dự đoán  */
function page_admin_dashboard() {
  return `
    ${heroHTML(
      '🛡️ Admin Panel',
      'Bảng Điều Khiển<br>Hệ Thống',
      'Tổng quan hoạt động giải đua ngựa — người dùng, giải đấu, đăng ký và kết quả.',
      [
        { val: '12', lbl: 'Giải đấu' },
        { val: '248', lbl: 'Người dùng' },
        { val: '5', lbl: 'Cuộc đua hôm nay' },
        { val: '7', lbl: 'Chờ duyệt' },
      ]
    )}
    <div class="grid-4">
      ${statCardHTML('fa-users',    'ic-blue',  '248', 'Tổng người dùng',   { dir:'up',  val:'12' })}
      ${statCardHTML('fa-trophy',   'ic-gold',  '12',  'Giải đấu đang chạy',{ dir:'up',  val:'2'  })}
      ${statCardHTML('fa-horse',    'ic-green', '89',  'Ngựa đã đăng ký',   { dir:'up',  val:'8'  })}
      ${statCardHTML('fa-hourglass-half','ic-red','7', 'Đăng ký chờ duyệt', { dir:'down',val:'3'  })}
    </div>
    <div class="grid-2">
      <!-- Duyệt đăng ký tham gia -->
      <div class="panel">
        <div class="panel-header">
          <h3>Đăng ký chờ duyệt</h3>
          <button class="btn btn-sm btn-outline" onclick="navigate('admin-registrations')">Xem tất cả</button>
        </div>
        <table class="data-table">
          <thead><tr><th>Ngựa</th><th>Chủ ngựa</th><th>Giải</th><th>Trạng thái</th><th></th></tr></thead>
          <tbody>
            <tr>
              <td>⚡ Thunder Bolt</td><td>Trần Văn Chủ</td><td>Grand Prix</td>
              <td>${badgeHTML('Chờ duyệt','gold')}</td>
              <td><button class="btn btn-sm btn-gold" onclick="toast('✅ Đã duyệt đăng ký Thunder Bolt')">Duyệt</button></td>
            </tr>
            <tr>
              <td>🌪️ Wind Racer</td><td>Nguyễn Thị B</td><td>Spring Cup</td>
              <td>${badgeHTML('Chờ duyệt','gold')}</td>
              <td><button class="btn btn-sm btn-gold" onclick="toast('✅ Đã duyệt đăng ký Wind Racer')">Duyệt</button></td>
            </tr>
            <tr>
              <td>🔥 Fire Storm</td><td>Lê Minh C</td><td>Classic Race</td>
              <td>${badgeHTML('Đang xét','blue')}</td>
              <td><button class="btn btn-sm btn-outline" onclick="toast('📋 Mở hồ sơ Fire Storm')">Chi tiết</button></td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Phân công trọng tài -->
      <div class="panel">
        <div class="panel-header">
          <h3>Phân công trọng tài hôm nay</h3>
          <button class="btn btn-sm btn-gold" onclick="navigate('admin-referees')"><i class="fa fa-plus"></i> Phân công</button>
        </div>
        <table class="data-table">
          <thead><tr><th>Trọng tài</th><th>Vòng đua</th><th>Giờ</th><th>Trạng thái</th></tr></thead>
          <tbody>
            <tr><td>Phạm Thị Trọng</td><td>Grand Prix V7</td><td>10:00</td><td>${badgeHTML('Đã nhận','green')}</td></tr>
            <tr><td>Ngô Văn Công</td><td>Classic V1</td><td>14:00</td><td>${badgeHTML('Chờ xác nhận','gold')}</td></tr>
            <tr><td>Hoàng Thị Án</td><td>Spring Cup V5</td><td>16:00</td><td>${badgeHTML('Đã nhận','green')}</td></tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Quản lý tài khoản nhanh -->
    <div class="panel">
      <div class="panel-header">
        <h3>Tài khoản người dùng gần đây</h3>
        <button class="btn btn-sm btn-gold" onclick="navigate('admin-users')"><i class="fa fa-users"></i> Quản lý tất cả</button>
      </div>
      <table class="data-table">
        <thead><tr><th>Tên</th><th>Vai trò</th><th>Ngày tham gia</th><th>Trạng thái</th><th></th></tr></thead>
        <tbody>
          <tr><td>Trần Văn Chủ</td><td>${badgeHTML('Horse Owner','blue')}</td><td>10/01/2025</td><td>${badgeHTML('Hoạt động','green')}</td><td><button class="btn btn-sm btn-outline" onclick="toast('✏️ Chỉnh sửa Trần Văn Chủ')"><i class="fa fa-edit"></i></button></td></tr>
          <tr><td>Lê Minh Kỵ</td><td>${badgeHTML('Jockey','gold')}</td><td>15/02/2025</td><td>${badgeHTML('Hoạt động','green')}</td><td><button class="btn btn-sm btn-outline" onclick="toast('✏️ Chỉnh sửa Lê Minh Kỵ')"><i class="fa fa-edit"></i></button></td></tr>
          <tr><td>Phạm Thị Trọng</td><td>${badgeHTML('Race Referee','red')}</td><td>20/03/2025</td><td>${badgeHTML('Hoạt động','green')}</td><td><button class="btn btn-sm btn-outline" onclick="toast('✏️ Chỉnh sửa Phạm Thị Trọng')"><i class="fa fa-edit"></i></button></td></tr>
          <tr><td>Vũ Thị Khán</td><td>${badgeHTML('Spectator','gray')}</td><td>05/04/2025</td><td>${badgeHTML('Hoạt động','green')}</td><td><button class="btn btn-sm btn-outline" onclick="toast('✏️ Chỉnh sửa Vũ Thị Khán')"><i class="fa fa-edit"></i></button></td></tr>
        </tbody>
      </table>
    </div>`;
}

/* Admin — Tài khoản người dùng */
function page_admin_users() {
  const users = [
    ['Trần Văn Chủ',  'chunguyen@mail.com',   'Horse Owner',  '10/01/2025', 'Hoạt động'],
    ['Lê Minh Kỵ',    'jockey.le@mail.com',   'Jockey',       '15/02/2025', 'Hoạt động'],
    ['Phạm Thị Trọng','referee.pham@mail.com', 'Race Referee', '20/03/2025', 'Hoạt động'],
    ['Vũ Thị Khán',   'spectator.vu@mail.com', 'Spectator',   '05/04/2025', 'Hoạt động'],
    ['Nguyễn Hoàng',  'hoang.ng@mail.com',    'Horse Owner',  '12/05/2025', 'Tạm khóa'],
    ['Đinh Văn Tốc',  'toc.dinh@mail.com',    'Jockey',       '01/06/2025', 'Hoạt động'],
  ];
  const roleColor = r => r==='Horse Owner'?'blue':r==='Jockey'?'gold':r==='Race Referee'?'red':'gray';
  return `
    <div class="section-title"><i class="fa fa-users" style="color:var(--gold)"></i> Quản lý tài khoản người dùng</div>
    <div class="flex-between" style="margin-bottom:18px;gap:10px">
      <div style="display:flex;gap:10px;flex:1">
        <input  class="form-control" style="max-width:280px" placeholder="🔍  Tìm tên, email..."/>
        <select class="form-control" style="max-width:180px">
          <option>Tất cả vai trò</option>
          <option>Horse Owner</option><option>Jockey</option>
          <option>Race Referee</option><option>Spectator</option>
        </select>
      </div>
      <button class="btn btn-gold" onclick="toast('📋 Mở form thêm tài khoản mới')"><i class="fa fa-plus"></i> Thêm tài khoản</button>
    </div>
    <div class="panel">
      <table class="data-table">
        <thead><tr><th>#</th><th>Tên đầy đủ</th><th>Email</th><th>Vai trò</th><th>Ngày tham gia</th><th>Trạng thái</th><th>Thao tác</th></tr></thead>
        <tbody>
          ${users.map((u,i) => `
            <tr>
              <td class="text-gray">${i+1}</td>
              <td class="fw-700">${u[0]}</td>
              <td class="text-gray">${u[1]}</td>
              <td>${badgeHTML(u[2], roleColor(u[2]))}</td>
              <td class="text-gray">${u[3]}</td>
              <td>${badgeHTML(u[4], u[4]==='Hoạt động'?'green':'red')}</td>
              <td style="display:flex;gap:6px">
                <button class="btn btn-sm btn-outline" onclick="toast('✏️ Chỉnh sửa: ${u[0]}')"><i class="fa fa-edit"></i></button>
                <button class="btn btn-sm btn-danger"  onclick="toast('🔒 ${u[4]==='Hoạt động'?'Khóa':'Mở khóa'}: ${u[0]}')"><i class="fa fa-ban"></i></button>
              </td>
            </tr>`).join('')}
        </tbody>
      </table>
    </div>`;
}

/* Admin — Phân quyền Role */
function page_admin_roles() {
  return `
    <div class="section-title"><i class="fa fa-shield-alt" style="color:var(--gold)"></i> Phân quyền cho các Role</div>
    <div class="panel">
      <table class="data-table">
        <thead><tr><th>Vai trò</th><th>Số lượng</th><th>Chức năng chính</th><th>Thao tác</th></tr></thead>
        <tbody>
          ${[
            ['Horse Owner', 45,  'Đăng ký ngựa, thuê Jockey, theo dõi kết quả'],
            ['Jockey',      32,  'Nhận lời mời, xác nhận tham gia, xem thành tích'],
            ['Race Referee',12,  'Kiểm tra ngựa, giám sát đua, xác nhận kết quả'],
            ['Spectator',  159,  'Xem lịch đua, theo dõi trực tiếp, dự đoán'],
          ].map(r => `
            <tr>
              <td class="fw-700">${r[0]}</td>
              <td>${r[1]} người dùng</td>
              <td class="text-gray">${r[2]}</td>
              <td><button class="btn btn-sm btn-outline" onclick="toast('⚙️ Chỉnh quyền: ${r[0]}')"><i class="fa fa-cog"></i> Chỉnh quyền</button></td>
            </tr>`).join('')}
        </tbody>
      </table>
    </div>`;
}

/* Admin — Thông tin giải đấu & Lập lịch */
function page_admin_tournaments() {
  return `
    <div class="section-title"><i class="fa fa-trophy" style="color:var(--gold)"></i> Thông tin giải đấu & Lập lịch thi đấu</div>
    <div style="display:flex;gap:10px;margin-bottom:18px">
      <button class="btn btn-gold" onclick="toast('🏆 Tạo giải đấu mới')"><i class="fa fa-plus"></i> Tạo giải đấu</button>
      <button class="btn btn-outline" onclick="navigate('admin-schedule')"><i class="fa fa-calendar-plus"></i> Lập lịch thi đấu</button>
    </div>
    <div class="panel">
      <table class="data-table">
        <thead><tr><th>Tên giải</th><th>Số vòng đua</th><th>Ngựa tham gia</th><th>Thời gian</th><th>Tổng giải thưởng</th><th>Trạng thái</th><th></th></tr></thead>
        <tbody>
          ${[
            ['Grand Prix 2025', '8 vòng', '24 ngựa', '01/06 – 30/06/2025', '₫200,000,000', 'Đang diễn ra'],
            ['Spring Cup',      '5 vòng', '16 ngựa', '15/03 – 15/04/2025', '₫80,000,000',  'Đã kết thúc'],
            ['Classic Race',    '6 vòng', '20 ngựa', '01/08 – 31/08/2025', '₫120,000,000', 'Sắp diễn ra'],
            ['Heritage Trophy', '4 vòng', '12 ngựa', '10/09 – 10/10/2025', '₫60,000,000',  'Sắp diễn ra'],
          ].map(t => `
            <tr>
              <td class="fw-700 text-gold">${t[0]}</td>
              <td>${t[1]}</td><td>${t[2]}</td>
              <td class="text-gray">${t[3]}</td>
              <td class="text-success fw-700">${t[4]}</td>
              <td>${badgeHTML(t[5], t[5]==='Đang diễn ra'?'green':t[5]==='Đã kết thúc'?'gray':'blue')}</td>
              <td style="display:flex;gap:6px">
                <button class="btn btn-sm btn-outline" onclick="toast('📋 Chi tiết: ${t[0]}')">Chi tiết</button>
                <button class="btn btn-sm btn-outline" onclick="toast('✏️ Chỉnh sửa: ${t[0]}')"><i class="fa fa-edit"></i></button>
              </td>
            </tr>`).join('')}
        </tbody>
      </table>
    </div>`;
}

/* Admin — Lập lịch thi đấu */
function page_admin_schedule() {
  return `
    <div class="section-title"><i class="fa fa-calendar-alt" style="color:var(--gold)"></i> Lập lịch thi đấu & Vòng đua</div>
    <div class="panel">
      <div class="panel-header"><h3>Tạo lịch vòng đua</h3></div>
      <div class="form-body">
        <div class="form-grid" style="margin-bottom:16px">
          <div class="form-group"><label>Giải đấu</label>
            <select class="form-control"><option>Grand Prix 2025</option><option>Classic Race</option></select></div>
          <div class="form-group"><label>Vòng số</label>
            <input class="form-control" type="number" value="8" min="1"/></div>
          <div class="form-group"><label>Ngày thi đấu</label>
            <input class="form-control" type="date" value="2025-06-28"/></div>
          <div class="form-group"><label>Giờ bắt đầu</label>
            <input class="form-control" type="time" value="10:00"/></div>
          <div class="form-group"><label>Đường đua</label>
            <select class="form-control"><option>Đường đua chính (1800m)</option><option>Đường đua phụ (1200m)</option></select></div>
          <div class="form-group"><label>Số ngựa tối đa</label>
            <input class="form-control" type="number" value="8"/></div>
        </div>
      </div>
      <div class="form-actions">
        <button class="btn btn-gold" onclick="toast('📅 Đã lập lịch vòng đua thành công')"><i class="fa fa-save"></i> Lưu lịch</button>
        <button class="btn btn-outline" onclick="toast('🔄 Đã xóa form')">Hủy</button>
      </div>
    </div>`;
}

/* Admin — Sắp xếp cuộc đua */
function page_admin_races() {
  return `
    <div class="section-title"><i class="fa fa-flag-checkered" style="color:var(--gold)"></i> Sắp xếp cuộc đua & Vòng đua</div>
    <div class="panel">
      <div class="panel-header"><h3>Grand Prix 2025 — Vòng 8 (28/06/2025)</h3>
        <button class="btn btn-sm btn-gold" onclick="toast('✅ Đã lưu sắp xếp cuộc đua')"><i class="fa fa-save"></i> Lưu</button>
      </div>
      <table class="data-table">
        <thead><tr><th>Làn đua</th><th>Ngựa</th><th>Chủ ngựa</th><th>Jockey</th><th>Trọng tài</th><th>Thao tác</th></tr></thead>
        <tbody>
          ${[
            ['1','⚡ Thunder Bolt','Trần Văn Chủ','Đinh Văn Tốc','Phạm Thị Trọng'],
            ['2','🌪️ Wind Racer', 'Nguyễn Thị B','Lê Minh Kỵ',  'Phạm Thị Trọng'],
            ['3','🔥 Fire Storm', 'Lê Minh C',   'Nguyễn V. Nam','Phạm Thị Trọng'],
            ['4','💨 Silver Breeze','Phạm Đức D', 'Hoàng Thị Lan','Phạm Thị Trọng'],
          ].map(r => `
            <tr>
              <td class="fw-700 text-gold">Làn ${r[0]}</td>
              <td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td>${r[4]}</td>
              <td><button class="btn btn-sm btn-outline" onclick="toast('✏️ Chỉnh sắp xếp làn ${r[0]}')"><i class="fa fa-edit"></i></button></td>
            </tr>`).join('')}
        </tbody>
      </table>
    </div>`;
}

/* Admin — Duyệt đăng ký */
function page_admin_registrations() {
  return `
    <div class="section-title"><i class="fa fa-clipboard-check" style="color:var(--gold)"></i> Duyệt đăng ký tham gia giải</div>
    <div class="panel">
      <table class="data-table">
        <thead><tr><th>Ngựa</th><th>Chủ ngựa</th><th>Giải đấu</th><th>Vòng</th><th>Ngày nộp</th><th>Trạng thái</th><th>Thao tác</th></tr></thead>
        <tbody>
          ${[
            ['⚡ Thunder Bolt','Trần Văn Chủ','Grand Prix 2025','Vòng 8','20/06/2025','Chờ duyệt'],
            ['🌪️ Wind Racer', 'Nguyễn Thị B','Spring Cup',    'Vòng 5','18/06/2025','Chờ duyệt'],
            ['🔥 Fire Storm', 'Lê Minh C',   'Classic Race',  'Vòng 1','15/06/2025','Đang xét'],
            ['💨 Silver Breeze','Phạm Đức D','Grand Prix 2025','Vòng 8','22/06/2025','Chờ duyệt'],
            ['🌊 Ocean Wave', 'Trần Văn Chủ','Classic Race',  'Vòng 1','23/06/2025','Chờ duyệt'],
          ].map(r => `
            <tr>
              <td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td>
              <td class="text-gray">${r[4]}</td>
              <td>${badgeHTML(r[5], r[5]==='Chờ duyệt'?'gold':'blue')}</td>
              <td style="display:flex;gap:6px">
                <button class="btn btn-sm btn-gold"    onclick="toast('✅ Đã duyệt: ${r[0]}')">Duyệt</button>
                <button class="btn btn-sm btn-danger"  onclick="toast('❌ Đã từ chối: ${r[0]}')">Từ chối</button>
              </td>
            </tr>`).join('')}
        </tbody>
      </table>
    </div>`;
}

/* Admin — Danh sách ngựa */
function page_admin_horses() {
  return `
    <div class="section-title"><i class="fa fa-horse" style="color:var(--gold)"></i> Danh sách ngựa thi đấu</div>
    <div class="panel">
      <table class="data-table">
        <thead><tr><th>Ngựa</th><th>Chủ ngựa</th><th>Tuổi</th><th>Giống</th><th>Giải đấu</th><th>Trạng thái</th></tr></thead>
        <tbody>
          ${[
            ['⚡ Thunder Bolt','Trần Văn Chủ','5','Thoroughbred','Grand Prix 2025','Đang thi đấu'],
            ['🌪️ Wind Racer', 'Nguyễn Thị B','4','Arabian',     'Spring Cup',    'Đang thi đấu'],
            ['🔥 Fire Storm', 'Lê Minh C',   '6','Quarter Horse','Classic Race',  'Sắp thi đấu'],
            ['💨 Silver Breeze','Phạm Đức D','3','Thoroughbred','Grand Prix 2025','Đang thi đấu'],
            ['🌊 Ocean Wave', 'Trần Văn Chủ','4','Arabian',     'Classic Race',  'Chờ duyệt'],
          ].map(h => `
            <tr>
              <td class="fw-700">${h[0]}</td><td>${h[1]}</td><td>${h[2]} tuổi</td>
              <td class="text-gray">${h[3]}</td><td>${h[4]}</td>
              <td>${badgeHTML(h[5], h[5]==='Đang thi đấu'?'green':h[5]==='Chờ duyệt'?'gold':'blue')}</td>
            </tr>`).join('')}
        </tbody>
      </table>
    </div>`;
}

/* Admin — Danh sách Jockey */
function page_admin_jockeys() {
  return `
    <div class="section-title"><i class="fa fa-user-tie" style="color:var(--gold)"></i> Danh sách Jockey</div>
    <div class="panel">
      <table class="data-table">
        <thead><tr><th>Jockey</th><th>Kinh nghiệm</th><th>Ngựa hiện tại</th><th>Tổng cuộc đua</th><th>Huy chương</th><th>Tình trạng</th></tr></thead>
        <tbody>
          ${[
            ['Đinh Văn Tốc',  '8 năm','⚡ Thunder Bolt','54','🥇×12 🥈×5','Đang hợp đồng'],
            ['Lê Minh Kỵ',    '5 năm','🌪️ Wind Racer', '28','🥇×7 🥈×8', 'Đang hợp đồng'],
            ['Nguyễn Văn Nam','3 năm','🌙 Midnight',   '15','🥇×3 🥈×4', 'Đang hợp đồng'],
            ['Hoàng Thị Lan', '6 năm','—',             '36','🥇×9 🥈×6', 'Sẵn sàng'],
          ].map(j => `
            <tr>
              <td class="fw-700">👤 ${j[0]}</td><td>${j[1]}</td><td>${j[2]}</td>
              <td>${j[3]}</td><td>${j[4]}</td>
              <td>${badgeHTML(j[5], j[5]==='Sẵn sàng'?'green':'blue')}</td>
            </tr>`).join('')}
        </tbody>
      </table>
    </div>`;
}

/* Admin — Phân công trọng tài */
function page_admin_referees() {
  return `
    <div class="section-title"><i class="fa fa-balance-scale" style="color:var(--gold)"></i> Phân công trọng tài</div>
    <div class="panel" style="margin-bottom:20px">
      <div class="panel-header"><h3>Phân công mới</h3></div>
      <div class="form-body">
        <div class="form-grid" style="margin-bottom:16px">
          <div class="form-group"><label>Trọng tài</label>
            <select class="form-control"><option>Phạm Thị Trọng</option><option>Ngô Văn Công</option><option>Hoàng Thị Án</option></select></div>
          <div class="form-group"><label>Vòng đua</label>
            <select class="form-control"><option>Grand Prix V8 — 28/06</option><option>Classic Race V1 — 05/08</option></select></div>
        </div>
      </div>
      <div class="form-actions">
        <button class="btn btn-gold" onclick="toast('✅ Đã phân công trọng tài thành công')"><i class="fa fa-save"></i> Phân công</button>
      </div>
    </div>
    <div class="panel">
      <div class="panel-header"><h3>Lịch phân công</h3></div>
      <table class="data-table">
        <thead><tr><th>Trọng tài</th><th>Vòng đua</th><th>Ngày</th><th>Giờ</th><th>Trạng thái</th></tr></thead>
        <tbody>
          <tr><td>Phạm Thị Trọng</td><td>Grand Prix V7</td><td>20/06/2025</td><td>10:00</td><td>${badgeHTML('Hoàn thành','green')}</td></tr>
          <tr><td>Ngô Văn Công</td><td>Classic Race V1</td><td>05/08/2025</td><td>14:00</td><td>${badgeHTML('Chờ xác nhận','gold')}</td></tr>
          <tr><td>Phạm Thị Trọng</td><td>Grand Prix V8</td><td>28/06/2025</td><td>10:00</td><td>${badgeHTML('Đã xác nhận','blue')}</td></tr>
        </tbody>
      </table>
    </div>`;
}

/* Admin — Công bố kết quả */
function page_admin_results() {
  return `
    <div class="section-title"><i class="fa fa-medal" style="color:var(--gold)"></i> Công bố kết quả thi đấu</div>
    <div class="panel">
      <div class="panel-header">
        <h3>Vòng 7 — Grand Prix 2025</h3>
        ${badgeHTML('Sẵn sàng công bố','green')}
      </div>
      <div class="p-22">
        <table class="data-table" style="margin-bottom:16px">
          <thead><tr><th>Hạng</th><th>Ngựa</th><th>Jockey</th><th>Chủ ngựa</th><th>Thời gian</th><th>Giải thưởng</th></tr></thead>
          <tbody>
            <tr>
              <td><div class="lb-rank rank-1">1</div></td>
              <td class="fw-700">⚡ Thunder Bolt</td><td>Đinh Văn Tốc</td><td>Trần Văn Chủ</td>
              <td class="text-success fw-700">1:42.33</td><td class="text-gold fw-700">₫20,000,000</td>
            </tr>
            <tr>
              <td><div class="lb-rank rank-2">2</div></td>
              <td>🌪️ Wind Racer</td><td>Lê Minh Kỵ</td><td>Nguyễn Thị B</td>
              <td>1:43.01</td><td class="text-gray">₫10,000,000</td>
            </tr>
            <tr>
              <td><div class="lb-rank rank-3">3</div></td>
              <td>🔥 Fire Storm</td><td>Nguyễn Văn Nam</td><td>Lê Minh C</td>
              <td>1:44.50</td><td class="text-gray">₫5,000,000</td>
            </tr>
            <tr>
              <td><div class="lb-rank rank-n">4</div></td>
              <td>💨 Silver Breeze</td><td>Hoàng Thị Lan</td><td>Phạm Đức D</td>
              <td>1:45.88</td><td class="text-gray">—</td>
            </tr>
          </tbody>
        </table>
        <div style="display:flex;gap:10px">
          <button class="btn btn-gold" onclick="toast('📢 Đã công bố kết quả Vòng 7 Grand Prix 2025!')">
            <i class="fa fa-bullhorn"></i> Công bố kết quả
          </button>
          <button class="btn btn-outline" onclick="toast('📄 Đang xuất báo cáo PDF...')">
            <i class="fa fa-file-pdf"></i> Xuất báo cáo
          </button>
        </div>
      </div>
    </div>`;
}

/* Admin — Quản lý dự đoán */
function page_admin_predictions() {
  return `
    <div class="section-title"><i class="fa fa-dice" style="color:var(--gold)"></i> Quản lý dự đoán kết quả</div>
    <div class="grid-3">
      ${statCardHTML('fa-dice',       'ic-gold',  '1,243', 'Lượt dự đoán',   null)}
      ${statCardHTML('fa-check',      'ic-green', '68%',   'Tỷ lệ đúng TB',  null)}
      ${statCardHTML('fa-coins',      'ic-blue',  '₫4.2M', 'Thưởng đã phát', null)}
    </div>
    <div class="panel">
      <div class="panel-header"><h3>Dự đoán theo vòng đua</h3></div>
      <table class="data-table">
        <thead><tr><th>Vòng đua</th><th>Ngựa thắng</th><th>Lượt dự đoán</th><th>Dự đoán đúng</th><th>Thưởng đã phát</th><th>Trạng thái</th></tr></thead>
        <tbody>
          ${[
            ['Grand Prix V7','⚡ Thunder Bolt','312','211 (67%)','₫633,000','Đã phát thưởng'],
            ['Grand Prix V6','⚡ Thunder Bolt','287','196 (68%)','₫588,000','Đã phát thưởng'],
            ['Spring Cup V5','🌪️ Wind Racer', '198','122 (62%)','₫366,000','Đã phát thưởng'],
            ['Grand Prix V8','—',             '156','—',         '—',       'Đang mở dự đoán'],
          ].map(r => `
            <tr>
              <td class="fw-700">${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td>
              <td class="text-success">${r[3]}</td><td class="text-gold">${r[4]}</td>
              <td>${badgeHTML(r[5], r[5]==='Đã phát thưởng'?'green':'blue')}</td>
            </tr>`).join('')}
        </tbody>
      </table>
    </div>`;
}

/* ══════════════════════════════════════
   HORSE OWNER PAGES
   ══════════════════════════════════════ */

function page_owner_dashboard() {
  return `
    ${heroHTML(
      '🐴 Horse Owner',
      'Chào mừng trở lại,<br>Trần Văn Chủ',
      'Quản lý đàn ngựa, xác nhận tham gia cuộc đua và theo dõi kết quả.',
      [{ val:'4', lbl:'Ngựa của tôi' }, { val:'2', lbl:'Đang thi đấu' }, { val:'₫30M', lbl:'Tiền thưởng tích lũy' }]
    )}
    <div class="grid-3">
      ${statCardHTML('fa-horse',       'ic-gold',  '4', 'Tổng số ngựa',        null)}
      ${statCardHTML('fa-check-circle','ic-green', '2', 'Đang thi đấu',        null)}
      ${statCardHTML('fa-calendar',    'ic-blue',  '3', 'Cuộc đua sắp tới',    null)}
    </div>
    <div class="grid-2">
      <div class="panel">
        <div class="panel-header">
          <h3>Ngựa của tôi</h3>
          <button class="btn btn-sm btn-gold" onclick="navigate('owner-horses')">Quản lý</button>
        </div>
        <table class="data-table">
          <thead><tr><th>Ngựa</th><th>Jockey</th><th>Trạng thái</th></tr></thead>
          <tbody>
            <tr><td>⚡ Thunder Bolt</td><td>Đinh Văn Tốc</td><td>${badgeHTML('Đang thi đấu','green')}</td></tr>
            <tr><td>🌊 Ocean Wave</td><td>Chưa có</td><td>${badgeHTML('Chờ duyệt','gold')}</td></tr>
            <tr><td>🌙 Midnight Star</td><td>Nguyễn Văn Nam</td><td>${badgeHTML('Đang thi đấu','green')}</td></tr>
            <tr><td>🍃 Green Arrow</td><td>Chưa có</td><td>${badgeHTML('Chưa đăng ký','gray')}</td></tr>
          </tbody>
        </table>
      </div>
      <div class="panel">
        <div class="panel-header">
          <h3>Lịch thi đấu sắp tới</h3>
          <button class="btn btn-sm btn-outline" onclick="navigate('owner-schedule')">Xem đầy đủ</button>
        </div>
        <table class="data-table">
          <thead><tr><th>Ngựa</th><th>Vòng đua</th><th>Ngày</th></tr></thead>
          <tbody>
            <tr><td>⚡ Thunder Bolt</td><td>Grand Prix V8</td><td class="text-gold">28/06/2025</td></tr>
            <tr><td>🌙 Midnight Star</td><td>Grand Prix V8</td><td class="text-gold">28/06/2025</td></tr>
            <tr><td>🌊 Ocean Wave</td><td>Classic Race V1</td><td class="text-gray">05/08/2025</td></tr>
          </tbody>
        </table>
      </div>
    </div>`;
}

function page_owner_horses() {
  return `
    <div class="section-title"><i class="fa fa-horse" style="color:var(--gold)"></i> Thông tin ngựa của tôi</div>
    <div style="margin-bottom:18px">
      <button class="btn btn-gold" onclick="toast('➕ Mở form đăng ký ngựa mới')"><i class="fa fa-plus"></i> Thêm ngựa</button>
    </div>
    <div class="panel">
      <table class="data-table">
        <thead><tr><th>Tên ngựa</th><th>Tuổi</th><th>Giống</th><th>Jockey</th><th>Giải đấu</th><th>Thành tích</th><th>Trạng thái</th><th></th></tr></thead>
        <tbody>
          ${[
            ['⚡ Thunder Bolt','5','Thoroughbred','Đinh Văn Tốc',  'Grand Prix 2025','🥇×3 🥈×1','Đang thi đấu'],
            ['🌊 Ocean Wave', '4','Arabian',     'Chưa có',        'Classic Race',  '—',         'Chờ duyệt'],
            ['🌙 Midnight Star','6','Quarter','Nguyễn Văn Nam','Grand Prix 2025','🥈×2 🥉×1','Đang thi đấu'],
            ['🍃 Green Arrow','3','Thoroughbred','Chưa có',       '—',             '—',         'Chưa đăng ký'],
          ].map(h => `
            <tr>
              <td class="fw-700">${h[0]}</td><td>${h[1]} tuổi</td><td class="text-gray">${h[2]}</td>
              <td>${h[3]}</td><td>${h[4]}</td>
              <td><div class="medal-row">${h[5]}</div></td>
              <td>${badgeHTML(h[6], h[6]==='Đang thi đấu'?'green':h[6]==='Chờ duyệt'?'gold':'gray')}</td>
              <td><button class="btn btn-sm btn-outline" onclick="toast('✏️ Chỉnh sửa: ${h[0]}')"><i class="fa fa-edit"></i></button></td>
            </tr>`).join('')}
        </tbody>
      </table>
    </div>`;
}

function page_owner_register() {
  return `
    <div class="section-title"><i class="fa fa-plus-circle" style="color:var(--gold)"></i> Đăng ký ngựa tham gia giải đấu</div>
    <div class="panel">
      <div class="panel-header"><h3>Form đăng ký</h3></div>
      <div class="form-body">
        <div class="form-grid" style="margin-bottom:16px">
          <div class="form-group"><label>Chọn ngựa</label>
            <select class="form-control"><option>⚡ Thunder Bolt</option><option>🌊 Ocean Wave</option><option>🍃 Green Arrow</option></select></div>
          <div class="form-group"><label>Giải đấu</label>
            <select class="form-control"><option>Grand Prix 2025</option><option>Classic Race</option><option>Heritage Trophy</option></select></div>
          <div class="form-group"><label>Vòng đua</label>
            <select class="form-control"><option>Vòng 8 — 28/06/2025</option><option>Vòng 1 — 05/08/2025</option></select></div>
          <div class="form-group"><label>Jockey dự kiến</label>
            <select class="form-control"><option>Đinh Văn Tốc</option><option>Hoàng Thị Lan</option><option>Chưa xác định</option></select></div>
          <div class="form-group" style="grid-column:1/-1"><label>Ghi chú</label>
            <input class="form-control" placeholder="Thông tin bổ sung (nếu có)..."/></div>
        </div>
      </div>
      <div class="form-actions">
        <button class="btn btn-gold" onclick="toast('📨 Đã gửi đăng ký — chờ Admin duyệt')"><i class="fa fa-paper-plane"></i> Gửi đăng ký</button>
        <button class="btn btn-outline">Hủy</button>
      </div>
    </div>`;
}

function page_owner_jockeys() {
  return `
    <div class="section-title"><i class="fa fa-user-tie" style="color:var(--gold)"></i> Thuê & Chọn Jockey</div>
    <div class="panel">
      <table class="data-table">
        <thead><tr><th>Jockey</th><th>Kinh nghiệm</th><th>Tỷ lệ thắng</th><th>Huy chương</th><th>Tình trạng</th><th></th></tr></thead>
        <tbody>
          ${[
            ['Đinh Văn Tốc', '8 năm','68%','🥇×12 🥈×5','Đang có hợp đồng'],
            ['Lê Minh Kỵ',   '5 năm','54%','🥇×7 🥈×8', 'Đang có hợp đồng'],
            ['Nguyễn V. Nam','3 năm','41%','🥇×3 🥈×4', 'Đang có hợp đồng'],
            ['Hoàng Thị Lan','6 năm','60%','🥇×9 🥈×6', 'Sẵn sàng'],
          ].map(j => `
            <tr>
              <td class="fw-700">👤 ${j[0]}</td><td>${j[1]}</td>
              <td class="text-success fw-700">${j[2]}</td><td>${j[3]}</td>
              <td>${badgeHTML(j[4], j[4]==='Sẵn sàng'?'green':'gray')}</td>
              <td><button class="btn btn-sm ${j[4]==='Sẵn sàng'?'btn-gold':'btn-outline'}"
                onclick="toast('${j[4]==='Sẵn sàng'?'📨 Đã gửi lời mời đến '+j[0]:'⚠️ Jockey đang bận'}')"
              >${j[4]==='Sẵn sàng'?'Gửi lời mời':'Xem hồ sơ'}</button></td>
            </tr>`).join('')}
        </tbody>
      </table>
    </div>`;
}

function page_owner_jockey_list() {
  return `
    <div class="section-title"><i class="fa fa-list" style="color:var(--gold)"></i> Danh sách Jockey của ngựa tôi</div>
    <div class="panel">
      <table class="data-table">
        <thead><tr><th>Ngựa</th><th>Jockey</th><th>Ngày bắt đầu</th><th>Trạng thái xác nhận</th><th>Thao tác</th></tr></thead>
        <tbody>
          <tr><td>⚡ Thunder Bolt</td><td>Đinh Văn Tốc</td><td>01/06/2025</td><td>${badgeHTML('Jockey đã xác nhận','green')}</td>
            <td><button class="btn btn-sm btn-danger" onclick="toast('⚠️ Đã hủy hợp đồng với Đinh Văn Tốc')">Hủy hợp đồng</button></td></tr>
          <tr><td>🌙 Midnight Star</td><td>Nguyễn Văn Nam</td><td>01/06/2025</td><td>${badgeHTML('Jockey đã xác nhận','green')}</td>
            <td><button class="btn btn-sm btn-danger" onclick="toast('⚠️ Đã hủy hợp đồng với Nguyễn Văn Nam')">Hủy hợp đồng</button></td></tr>
          <tr><td>🌊 Ocean Wave</td><td>—</td><td>—</td><td>${badgeHTML('Chưa có Jockey','gray')}</td>
            <td><button class="btn btn-sm btn-gold" onclick="navigate('owner-jockeys')">Thuê Jockey</button></td></tr>
        </tbody>
      </table>
    </div>`;
}

function page_owner_schedule() {
  return `
    <div class="section-title"><i class="fa fa-calendar-alt" style="color:var(--gold)"></i> Lịch thi đấu của ngựa</div>
    <div class="panel">
      <table class="data-table">
        <thead><tr><th>Ngày</th><th>Giờ</th><th>Vòng đua</th><th>Ngựa</th><th>Jockey</th><th>Trạng thái</th></tr></thead>
        <tbody>
          ${[
            ['28/06/2025','10:00','Grand Prix V8','⚡ Thunder Bolt','Đinh Văn Tốc','Sắp diễn ra'],
            ['28/06/2025','14:00','Grand Prix V8','🌙 Midnight Star','Nguyễn V. Nam','Sắp diễn ra'],
            ['05/08/2025','09:00','Classic Race V1','🌊 Ocean Wave','—','Chờ duyệt'],
            ['20/06/2025','10:00','Grand Prix V7','⚡ Thunder Bolt','Đinh Văn Tốc','Đã hoàn thành'],
          ].map(r => `
            <tr>
              <td class="${r[5]==='Sắp diễn ra'?'text-gold':r[5]==='Đã hoàn thành'?'text-gray':'text-gray'} fw-700">${r[0]}</td>
              <td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td>${r[4]}</td>
              <td>${badgeHTML(r[5], r[5]==='Sắp diễn ra'?'blue':r[5]==='Đã hoàn thành'?'gray':'gold')}</td>
            </tr>`).join('')}
        </tbody>
      </table>
    </div>`;
}

function page_owner_race_confirm() {
  return `
    <div class="section-title"><i class="fa fa-check-double" style="color:var(--gold)"></i> Xác nhận tham gia cuộc đua</div>
    <div class="panel">
      <table class="data-table">
        <thead><tr><th>Cuộc đua</th><th>Ngựa</th><th>Jockey</th><th>Hạn xác nhận</th><th>Trạng thái</th><th></th></tr></thead>
        <tbody>
          <tr>
            <td>Grand Prix V8 — 28/06</td><td>⚡ Thunder Bolt</td><td>Đinh Văn Tốc</td>
            <td class="text-danger">26/06/2025</td><td>${badgeHTML('Chờ xác nhận','gold')}</td>
            <td style="display:flex;gap:6px">
              <button class="btn btn-sm btn-gold"   onclick="toast('✅ Đã xác nhận Thunder Bolt tham gia Grand Prix V8')">Xác nhận</button>
              <button class="btn btn-sm btn-danger" onclick="toast('❌ Đã từ chối tham gia')">Từ chối</button>
            </td>
          </tr>
          <tr>
            <td>Grand Prix V8 — 28/06</td><td>🌙 Midnight Star</td><td>Nguyễn V. Nam</td>
            <td class="text-danger">26/06/2025</td><td>${badgeHTML('Đã xác nhận','green')}</td>
            <td>${badgeHTML('Đã xác nhận','green')}</td>
          </tr>
        </tbody>
      </table>
    </div>`;
}

function page_owner_results() {
  return `
    <div class="section-title"><i class="fa fa-medal" style="color:var(--gold)"></i> Kết quả thi đấu & Bảng xếp hạng</div>
    <div class="panel">
      <table class="data-table">
        <thead><tr><th>Vòng đua</th><th>Ngựa</th><th>Hạng</th><th>Thời gian</th><th>Giải thưởng</th></tr></thead>
        <tbody>
          ${[
            ['Grand Prix V7','⚡ Thunder Bolt','1','1:42.33','₫20,000,000'],
            ['Grand Prix V6','⚡ Thunder Bolt','1','1:43.10','₫20,000,000'],
            ['Grand Prix V5','🌙 Midnight Star','2','1:43.88','₫10,000,000'],
            ['Spring Cup V5','🌙 Midnight Star','3','1:45.20','₫5,000,000'],
          ].map(r => `
            <tr>
              <td>${r[0]}</td><td class="fw-700">${r[1]}</td>
              <td><div class="lb-rank ${r[2]==='1'?'rank-1':r[2]==='2'?'rank-2':'rank-3'}">${r[2]}</div></td>
              <td class="text-success fw-700">${r[3]}</td>
              <td class="text-gold fw-700">${r[4]}</td>
            </tr>`).join('')}
        </tbody>
      </table>
    </div>`;
}

function page_owner_prizes() {
  return `
    <div class="section-title"><i class="fa fa-coins" style="color:var(--gold)"></i> Tiền thưởng</div>
    <div class="grid-3" style="margin-bottom:22px">
      ${statCardHTML('fa-coins',      'ic-gold',  '₫55M',  'Tổng tiền thưởng', null)}
      ${statCardHTML('fa-check',      'ic-green', '₫55M',  'Đã nhận',          null)}
      ${statCardHTML('fa-hourglass',  'ic-blue',  '₫0',    'Chờ giải ngân',    null)}
    </div>
    <div class="panel">
      <table class="data-table">
        <thead><tr><th>Vòng đua</th><th>Ngựa</th><th>Hạng</th><th>Tiền thưởng</th><th>Ngày nhận</th><th>Trạng thái</th></tr></thead>
        <tbody>
          ${[
            ['Grand Prix V7','⚡ Thunder Bolt','🥇 Nhất', '₫20,000,000','22/06/2025','Đã nhận'],
            ['Grand Prix V6','⚡ Thunder Bolt','🥇 Nhất', '₫20,000,000','15/06/2025','Đã nhận'],
            ['Grand Prix V5','🌙 Midnight Star','🥈 Nhì','₫10,000,000','08/06/2025','Đã nhận'],
            ['Spring Cup V5','🌙 Midnight Star','🥉 Ba',  '₫5,000,000', '18/04/2025','Đã nhận'],
          ].map(r => `
            <tr>
              <td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td>
              <td class="text-gold fw-700">${r[3]}</td>
              <td class="text-gray">${r[4]}</td>
              <td>${badgeHTML(r[5],'green')}</td>
            </tr>`).join('')}
        </tbody>
      </table>
    </div>`;
}

/* ══════════════════════════════════════
   JOCKEY PAGES
   ══════════════════════════════════════ */

function page_jockey_dashboard() {
  return `
    ${heroHTML(
      '👤 Jockey',
      'Hồ sơ thi đấu<br>Lê Minh Kỵ',
      'Xem lời mời, lịch thi đấu và theo dõi thành tích cá nhân.',
      [{ val:'28', lbl:'Tổng cuộc đua' }, { val:'7', lbl:'Huy chương vàng' }, { val:'54%', lbl:'Tỷ lệ thắng' }]
    )}
    <div class="grid-2">
      <div class="panel">
        <div class="panel-header"><h3>Lời mời đang chờ</h3>${badgeHTML('2 mới','gold')}</div>
        <div class="notif-list">
          <div class="notif-item">
            <div class="notif-icon ic-gold"><i class="fa fa-envelope"></i></div>
            <div>
              <div class="ni-text">Trần Văn Chủ mời điều khiển <strong>Thunder Bolt</strong></div>
              <div class="ni-time">Grand Prix V8 — 28/06/2025 · 10:00</div>
              <div class="ni-actions">
                <button class="btn btn-sm btn-gold"    onclick="toast('✅ Đã chấp nhận lời mời Thunder Bolt')">Chấp nhận</button>
                <button class="btn btn-sm btn-outline" onclick="toast('❌ Đã từ chối lời mời')">Từ chối</button>
              </div>
            </div>
          </div>
          <div class="notif-item">
            <div class="notif-icon ic-blue"><i class="fa fa-envelope"></i></div>
            <div>
              <div class="ni-text">Nguyễn Thị B mời điều khiển <strong>Ocean Wave</strong></div>
              <div class="ni-time">Classic Race V1 — 05/08/2025 · 09:00</div>
              <div class="ni-actions">
                <button class="btn btn-sm btn-gold"    onclick="toast('✅ Đã chấp nhận lời mời Ocean Wave')">Chấp nhận</button>
                <button class="btn btn-sm btn-outline" onclick="toast('❌ Đã từ chối lời mời')">Từ chối</button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="panel">
        <div class="panel-header"><h3>Lịch thi đấu sắp tới</h3></div>
        <table class="data-table">
          <thead><tr><th>Ngày</th><th>Vòng đua</th><th>Ngựa</th></tr></thead>
          <tbody>
            <tr><td class="text-gold fw-700">28/06</td><td>Grand Prix V8</td><td>⚡ Thunder Bolt</td></tr>
            <tr><td class="text-gray">05/08</td><td>Classic Race V1</td><td>Chờ xác nhận</td></tr>
          </tbody>
        </table>
      </div>
    </div>
    <div class="panel">
      <div class="panel-header"><h3>Thành tích cá nhân gần đây</h3></div>
      <table class="data-table">
        <thead><tr><th>Vòng đua</th><th>Ngựa điều khiển</th><th>Hạng</th><th>Thời gian</th></tr></thead>
        <tbody>
          <tr><td>Grand Prix V6</td><td>⚡ Thunder Bolt</td><td><div class="lb-rank rank-1">1</div></td><td class="text-success fw-700">1:43.10</td></tr>
          <tr><td>Spring Cup V5</td><td>🌪️ Wind Racer</td><td><div class="lb-rank rank-2">2</div></td><td>1:44.30</td></tr>
          <tr><td>Grand Prix V5</td><td>⚡ Thunder Bolt</td><td><div class="lb-rank rank-1">1</div></td><td class="text-success fw-700">1:42.80</td></tr>
        </tbody>
      </table>
    </div>`;
}

function page_jockey_invites() {
  return `
    <div class="section-title"><i class="fa fa-envelope-open-text" style="color:var(--gold)"></i> Lời mời từ chủ ngựa</div>
    <div class="panel">
      <table class="data-table">
        <thead><tr><th>Chủ ngựa</th><th>Ngựa</th><th>Vòng đua</th><th>Ngày đua</th><th>Hạn trả lời</th><th></th></tr></thead>
        <tbody>
          ${[
            ['Trần Văn Chủ', '⚡ Thunder Bolt','Grand Prix V8','28/06/2025','26/06/2025'],
            ['Nguyễn Thị B', '🌊 Ocean Wave', 'Classic Race V1','05/08/2025','03/08/2025'],
          ].map(r => `
            <tr>
              <td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td>
              <td class="text-gold">${r[3]}</td><td class="text-danger">${r[4]}</td>
              <td style="display:flex;gap:6px">
                <button class="btn btn-sm btn-gold"   onclick="toast('✅ Chấp nhận lời mời từ ${r[0]}')">Chấp nhận</button>
                <button class="btn btn-sm btn-danger" onclick="toast('❌ Từ chối lời mời từ ${r[0]}')">Từ chối</button>
              </td>
            </tr>`).join('')}
        </tbody>
      </table>
    </div>`;
}

function page_jockey_results() {
  return `
    <div class="section-title"><i class="fa fa-medal" style="color:var(--gold)"></i> Kết quả & Thành tích cá nhân</div>
    <div class="grid-3" style="margin-bottom:22px">
      ${statCardHTML('fa-trophy','ic-gold','7','Huy chương vàng',null)}
      ${statCardHTML('fa-medal', 'ic-blue','8','Huy chương bạc', null)}
      ${statCardHTML('fa-award', 'ic-green','4','Huy chương đồng',null)}
    </div>
    <div class="panel">
      <table class="data-table">
        <thead><tr><th>Vòng đua</th><th>Ngựa</th><th>Chủ ngựa</th><th>Hạng</th><th>Thời gian</th></tr></thead>
        <tbody>
          ${[
            ['Grand Prix V7','⚡ Thunder Bolt','Trần Văn Chủ','1','1:42.33'],
            ['Grand Prix V6','⚡ Thunder Bolt','Trần Văn Chủ','1','1:43.10'],
            ['Spring Cup V5','🌪️ Wind Racer', 'Nguyễn Thị B','2','1:44.30'],
            ['Grand Prix V5','⚡ Thunder Bolt','Trần Văn Chủ','1','1:42.80'],
            ['Classic Cup V3','🔥 Fire Storm','Lê Minh C',   '3','1:46.00'],
          ].map(r => `
            <tr>
              <td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td>
              <td><div class="lb-rank ${r[3]==='1'?'rank-1':r[3]==='2'?'rank-2':'rank-3'}">${r[3]}</div></td>
              <td class="${r[3]==='1'?'text-success fw-700':''}">${r[4]}</td>
            </tr>`).join('')}
        </tbody>
      </table>
    </div>`;
}

function page_jockey_ranking() {
  return `
    <div class="section-title"><i class="fa fa-list-ol" style="color:var(--gold)"></i> Bảng xếp hạng Jockey</div>
    <div class="panel">
      ${[
        {r:1,n:'Đinh Văn Tốc', w:12,s:5,b:2,pt:'1,240'},
        {r:2,n:'Hoàng Thị Lan',w:9, s:6,b:3,pt:'960'},
        {r:3,n:'Lê Minh Kỵ (Tôi)',w:7,s:8,b:4,pt:'820'},
        {r:4,n:'Nguyễn Văn Nam',w:3,s:4,b:5,pt:'380'},
      ].map(u => `
        <div class="lb-row ${u.r===3?'highlight-row':''}">
          <div class="lb-rank ${u.r<=3?'rank-'+u.r:'rank-n'}">${u.r}</div>
          <div class="lb-info">
            <div class="name">${u.n}</div>
            <div class="sub">🥇×${u.w} &nbsp;🥈×${u.s} &nbsp;🥉×${u.b}</div>
          </div>
          <div class="lb-score">${u.pt} điểm</div>
        </div>`).join('')}
    </div>`;
}

/* ══════════════════════════════════════
   RACE REFEREE PAGES
   ══════════════════════════════════════ */

function page_ref_dashboard() {
  return `
    ${heroHTML(
      '⚖️ Race Referee',
      'Bảng Điều Hành<br>Trọng Tài',
      'Kiểm tra ngựa, giám sát cuộc đua, ghi nhận vi phạm và xác nhận kết quả.',
      [{ val:'5', lbl:'Cuộc đua được phân công' }, { val:'2', lbl:'Vi phạm ghi nhận' }, { val:'3', lbl:'Biên bản lập' }]
    )}
    <div class="grid-2">
      <div class="panel">
        <div class="panel-header"><h3>Lịch công tác hôm nay</h3></div>
        <div class="timeline">
          <div class="tl-item">
            <div class="tl-dot done"><i class="fa fa-check" style="color:var(--success)"></i></div>
            <div class="tl-body">
              <div class="tl-title">Kiểm tra thông tin ngựa</div>
              <div class="tl-time">07:00 — 08:30</div>
              <div class="tl-desc">Xác minh sức khỏe và hồ sơ 8 ngựa tham gia Vòng 7</div>
            </div>
          </div>
          <div class="tl-item">
            <div class="tl-dot active"><i class="fa fa-broadcast-tower" style="color:var(--gold)"></i></div>
            <div class="tl-body">
              <div class="tl-title">Theo dõi trực tiếp Vòng 7</div>
              <div class="tl-time">10:00 — 11:30</div>
              <div class="tl-desc">Giám sát toàn bộ cuộc đua, xử lý vi phạm phát sinh</div>
            </div>
          </div>
          <div class="tl-item">
            <div class="tl-dot"><i class="fa fa-exclamation-triangle" style="color:var(--gray)"></i></div>
            <div class="tl-body">
              <div class="tl-title">Xử lý vi phạm & Ghi nhận</div>
              <div class="tl-time">11:30 — 12:00</div>
              <div class="tl-desc">Hoàn thiện hồ sơ vi phạm và quyết định hình thức xử lý</div>
            </div>
          </div>
          <div class="tl-item">
            <div class="tl-dot"><i class="fa fa-file-alt" style="color:var(--gray)"></i></div>
            <div class="tl-body">
              <div class="tl-title">Lập biên bản thi đấu</div>
              <div class="tl-time">12:00 — 13:00</div>
              <div class="tl-desc">Hoàn chỉnh biên bản, đề xuất xác nhận kết quả chính thức</div>
            </div>
          </div>
          <div class="tl-item">
            <div class="tl-dot"><i class="fa fa-check-circle" style="color:var(--gray)"></i></div>
            <div class="tl-body">
              <div class="tl-title">Xác nhận kết quả chính thức</div>
              <div class="tl-time">14:00</div>
              <div class="tl-desc">Ký duyệt và gửi kết quả lên Ban tổ chức</div>
            </div>
          </div>
        </div>
      </div>
      <div class="panel">
        <div class="panel-header"><h3>Vi phạm vừa ghi nhận</h3>
          <button class="btn btn-sm btn-gold" onclick="navigate('ref-violations')"><i class="fa fa-plus"></i> Thêm</button>
        </div>
        <table class="data-table">
          <thead><tr><th>Ngựa / Jockey</th><th>Loại vi phạm</th><th>Hình thức xử lý</th></tr></thead>
          <tbody>
            <tr><td>Wind Racer / Lê Minh Kỵ</td><td>Cản đường</td><td>${badgeHTML('Cảnh cáo','gold')}</td></tr>
            <tr><td>Fire Storm / Nguyễn V. Nam</td><td>Xuất phát sớm</td><td>${badgeHTML('Phạt +2 giây','red')}</td></tr>
          </tbody>
        </table>
      </div>
    </div>`;
}

function page_ref_verify() {
  return `
    <div class="section-title"><i class="fa fa-search" style="color:var(--gold)"></i> Kiểm tra thông tin ngựa trước cuộc đua</div>
    <div class="panel">
      <div class="panel-header"><h3>Grand Prix V8 — 28/06/2025 · 10:00</h3></div>
      <table class="data-table">
        <thead><tr><th>Ngựa</th><th>Chủ ngựa</th><th>Sức khỏe</th><th>Giấy tờ</th><th>Đủ điều kiện</th><th>Ghi chú</th></tr></thead>
        <tbody>
          ${[
            ['⚡ Thunder Bolt','Trần Văn Chủ','Tốt',     'Đầy đủ','✅ Đạt','—'],
            ['🌪️ Wind Racer', 'Nguyễn Thị B','Tốt',     'Đầy đủ','✅ Đạt','—'],
            ['🔥 Fire Storm', 'Lê Minh C',   'Trung bình','Đầy đủ','⚠️ Cần xem lại','Cần kiểm tra thêm'],
            ['💨 Silver Breeze','Phạm Đức D','Tốt',     'Đầy đủ','✅ Đạt','—'],
          ].map(h => `
            <tr>
              <td class="fw-700">${h[0]}</td><td>${h[1]}</td>
              <td>${badgeHTML(h[2], h[2]==='Tốt'?'green':'gold')}</td>
              <td>${badgeHTML(h[3],'green')}</td>
              <td class="fw-700">${h[4]}</td>
              <td class="text-gray">${h[5]}</td>
            </tr>`).join('')}
        </tbody>
      </table>
      <div class="form-actions">
        <button class="btn btn-gold" onclick="toast('✅ Đã xác nhận kiểm tra ngựa — Vòng 8 sẵn sàng')">Xác nhận hoàn tất kiểm tra</button>
      </div>
    </div>`;
}

function page_ref_live() {
  return `
    <div class="section-title"><i class="fa fa-broadcast-tower" style="color:var(--danger)"></i> Theo dõi cuộc đua trực tiếp</div>
    <div class="panel">
      <div class="p-22">
        <div class="live-pill"><div class="live-dot"></div>TRỰC TIẾP</div>
        <div class="flex-between" style="margin:12px 0 6px">
          <div>
            <div class="font-serif" style="font-size:20px;color:var(--cream)">Grand Prix 2025 — Vòng 7</div>
            <div class="text-gray" style="font-size:13px;margin-top:3px">Đường đua chính · 1800m · 4 ngựa tham gia</div>
          </div>
          <div class="race-timer" id="raceTimer">01:12</div>
        </div>
        <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--gray);margin-bottom:4px">
          <span>Tiến độ đường đua</span><span id="distPct">67%</span>
        </div>
        <div class="progress-bar-wrap" style="height:8px;margin-bottom:18px">
          <div class="progress-fill" id="raceProgress" style="width:67%"></div>
        </div>
        <div class="race-track-visual" id="raceTrack">
          ${[
            {e:'⚡',p:72,n:'Thunder Bolt'},
            {e:'🌪️',p:66,n:'Wind Racer'},
            {e:'🔥',p:59,n:'Fire Storm'},
            {e:'💨',p:53,n:'Silver Breeze'},
          ].map((h,i) => `
            <div class="race-lane">
              <div class="lane-num">${i+1}</div>
              <div class="horse-runner" id="runner${i}" style="left:${h.p}%">${h.e}</div>
              <div class="runner-name">${h.n}</div>
              <div class="lane-divider"></div>
            </div>`).join('')}
        </div>
        <div class="flex-between" style="margin-top:12px">
          <div style="font-size:13px;color:var(--gray)">Dẫn đầu: <strong class="text-gold">⚡ Thunder Bolt</strong></div>
          <button class="btn btn-sm btn-danger" onclick="navigate('ref-violations')"><i class="fa fa-exclamation-triangle"></i> Ghi nhận vi phạm</button>
        </div>
      </div>
    </div>`;
}

function page_ref_violations() {
  return `
    <div class="section-title"><i class="fa fa-exclamation-triangle" style="color:var(--gold)"></i> Ghi nhận & Xử lý vi phạm</div>
    <div class="panel" style="margin-bottom:20px">
      <div class="panel-header"><h3>Ghi nhận vi phạm mới</h3></div>
      <div class="form-body">
        <div class="form-grid" style="margin-bottom:16px">
          <div class="form-group"><label>Ngựa vi phạm</label>
            <select class="form-control"><option>⚡ Thunder Bolt</option><option>🌪️ Wind Racer</option><option>🔥 Fire Storm</option></select></div>
          <div class="form-group"><label>Loại vi phạm</label>
            <select class="form-control"><option>Cản đường</option><option>Xuất phát sớm</option><option>Vượt làn</option><option>Hành vi nguy hiểm</option></select></div>
          <div class="form-group"><label>Hình thức xử lý</label>
            <select class="form-control"><option>Cảnh cáo</option><option>Phạt thời gian +2s</option><option>Phạt thời gian +5s</option><option>Loại khỏi cuộc đua</option></select></div>
          <div class="form-group"><label>Km đường đua</label>
            <input class="form-control" placeholder="VD: Km 1.2"/></div>
          <div class="form-group" style="grid-column:1/-1"><label>Mô tả chi tiết</label>
            <input class="form-control" placeholder="Mô tả tình huống vi phạm..."/></div>
        </div>
      </div>
      <div class="form-actions">
        <button class="btn btn-gold" onclick="toast('📝 Đã ghi nhận vi phạm thành công')"><i class="fa fa-save"></i> Lưu vi phạm</button>
        <button class="btn btn-outline">Hủy</button>
      </div>
    </div>
    <div class="panel">
      <div class="panel-header"><h3>Vi phạm đã ghi nhận — Vòng 7</h3></div>
      <table class="data-table">
        <thead><tr><th>Ngựa / Jockey</th><th>Loại vi phạm</th><th>Vị trí</th><th>Hình thức</th><th>Thao tác</th></tr></thead>
        <tbody>
          <tr>
            <td>Wind Racer / Lê Minh Kỵ</td><td>Cản đường</td><td>Km 0.8</td>
            <td>${badgeHTML('Cảnh cáo','gold')}</td>
            <td><button class="btn btn-sm btn-outline" onclick="toast('✏️ Chỉnh sửa vi phạm')"><i class="fa fa-edit"></i></button></td>
          </tr>
          <tr>
            <td>Fire Storm / Nguyễn V. Nam</td><td>Xuất phát sớm</td><td>Xuất phát</td>
            <td>${badgeHTML('Phạt +2 giây','red')}</td>
            <td><button class="btn btn-sm btn-outline" onclick="toast('✏️ Chỉnh sửa vi phạm')"><i class="fa fa-edit"></i></button></td>
          </tr>
        </tbody>
      </table>
    </div>`;
}

function page_ref_confirm() {
  return `
    <div class="section-title"><i class="fa fa-check-circle" style="color:var(--gold)"></i> Xác nhận kết quả cuộc đua</div>
    <div class="panel">
      <div class="panel-header"><h3>Kết quả Vòng 7 — Grand Prix 2025</h3>${badgeHTML('Chờ xác nhận','gold')}</div>
      <div class="p-22">
        <table class="data-table" style="margin-bottom:20px">
          <thead><tr><th>Hạng</th><th>Ngựa</th><th>Jockey</th><th>Thời gian thực</th><th>Điều chỉnh</th><th>Thời gian cuối</th></tr></thead>
          <tbody>
            <tr><td><div class="lb-rank rank-1">1</div></td><td>⚡ Thunder Bolt</td><td>Đinh Văn Tốc</td><td>1:42.33</td><td>—</td><td class="text-success fw-700">1:42.33</td></tr>
            <tr><td><div class="lb-rank rank-2">2</div></td><td>🌪️ Wind Racer</td><td>Lê Minh Kỵ</td><td>1:43.01</td><td>—</td><td>1:43.01</td></tr>
            <tr><td><div class="lb-rank rank-3">3</div></td><td>🔥 Fire Storm</td><td>Nguyễn V. Nam</td><td>1:42.50</td><td class="text-danger">+2s (vi phạm)</td><td>1:44.50</td></tr>
            <tr><td><div class="lb-rank rank-n">4</div></td><td>💨 Silver Breeze</td><td>Hoàng Thị Lan</td><td>1:45.88</td><td>—</td><td>1:45.88</td></tr>
          </tbody>
        </table>
        <div style="display:flex;gap:10px">
          <button class="btn btn-gold" onclick="toast('✅ Đã xác nhận kết quả — Gửi lên Admin')"><i class="fa fa-check"></i> Xác nhận kết quả</button>
          <button class="btn btn-outline" onclick="navigate('ref-violations')"><i class="fa fa-edit"></i> Chỉnh sửa vi phạm</button>
        </div>
      </div>
    </div>`;
}

function page_ref_report() {
  return `
    <div class="section-title"><i class="fa fa-file-alt" style="color:var(--gold)"></i> Lập biên bản thi đấu</div>
    <div class="panel">
      <div class="panel-header"><h3>Biên bản — Vòng 7 Grand Prix 2025</h3></div>
      <div class="form-body">
        <div class="form-grid" style="margin-bottom:16px">
          <div class="form-group"><label>Cuộc đua</label>
            <input class="form-control" value="Grand Prix 2025 — Vòng 7" readonly/></div>
          <div class="form-group"><label>Trọng tài lập biên bản</label>
            <input class="form-control" value="Phạm Thị Trọng" readonly/></div>
          <div class="form-group"><label>Ngày thi đấu</label>
            <input class="form-control" value="20/06/2025" readonly/></div>
          <div class="form-group"><label>Địa điểm</label>
            <input class="form-control" value="Đường đua chính — 1800m"/></div>
          <div class="form-group" style="grid-column:1/-1"><label>Diễn biến cuộc đua</label>
            <textarea class="form-control" rows="3" style="resize:vertical">Cuộc đua diễn ra đúng lịch. Thunder Bolt dẫn đầu từ đầu đến cuối. Ghi nhận 2 vi phạm: Wind Racer cản đường tại Km 0.8 (cảnh cáo), Fire Storm xuất phát sớm (phạt +2 giây).</textarea></div>
          <div class="form-group" style="grid-column:1/-1"><label>Kết luận</label>
            <textarea class="form-control" rows="2" style="resize:vertical">Kết quả hợp lệ. Đề nghị công bố chính thức.</textarea></div>
        </div>
      </div>
      <div class="form-actions">
        <button class="btn btn-gold" onclick="toast('📄 Đã lưu & gửi biên bản lên Admin')"><i class="fa fa-save"></i> Lưu biên bản</button>
        <button class="btn btn-outline" onclick="toast('🖨️ Đang in biên bản...')"><i class="fa fa-print"></i> In</button>
      </div>
    </div>`;
}

/* ══════════════════════════════════════
   SPECTATOR PAGES
   ══════════════════════════════════════ */

function page_spec_dashboard() {
  return `
    ${heroHTML(
      '👁️ Spectator',
      'Chào mừng đến với<br>GallopTrack',
      'Theo dõi giải đua ngựa, dự đoán kết quả và cạnh tranh trên bảng xếp hạng.',
      [{ val:'5', lbl:'Giải đang diễn ra' }, { val:'1', lbl:'Live ngay bây giờ' }, { val:'75%', lbl:'Tỷ lệ dự đoán đúng' }]
    )}
    <div class="grid-3">
      ${statCardHTML('fa-broadcast-tower','ic-red',  '1',   'Đang live',       null)}
      ${statCardHTML('fa-dice',           'ic-gold', '3',   'Dự đoán đang mở', null)}
      ${statCardHTML('fa-coins',          'ic-green','2,100','Điểm tích lũy',   null)}
    </div>
    <div class="grid-2">
      <div class="panel">
        <div class="panel-header">
          <h3>🔴 Đang live — Grand Prix Vòng 7</h3>
          <button class="btn btn-sm btn-danger" onclick="navigate('spec-live')"><i class="fa fa-eye"></i> Xem ngay</button>
        </div>
        <div class="p-22">
          <div class="live-pill" style="margin-bottom:12px"><div class="live-dot"></div>LIVE</div>
          <div class="text-gray" style="font-size:13px;margin-bottom:10px">1800m · Đã chạy 67% · ~30 giây còn lại</div>
          <div class="progress-bar-wrap"><div class="progress-fill" style="width:67%"></div></div>
          <div style="margin-top:12px;font-size:13px">
            Dẫn đầu: <strong class="text-gold">⚡ Thunder Bolt</strong>
          </div>
        </div>
      </div>
      <div class="panel">
        <div class="panel-header">
          <h3>Lịch đua sắp tới</h3>
          <button class="btn btn-sm btn-outline" onclick="navigate('spec-tournament')">Xem tất cả</button>
        </div>
        <table class="data-table">
          <thead><tr><th>Thời gian</th><th>Vòng đua</th><th>Dự đoán</th></tr></thead>
          <tbody>
            <tr>
              <td class="text-gold fw-700">Hôm nay 14:00</td>
              <td>Grand Prix V8</td>
              <td><button class="btn btn-sm btn-gold" onclick="navigate('spec-predict')">Dự đoán ngay</button></td>
            </tr>
            <tr>
              <td class="text-gray">27/06 09:00</td>
              <td>Classic Race V1</td>
              <td><button class="btn btn-sm btn-outline" onclick="navigate('spec-predict')">Dự đoán</button></td>
            </tr>
            <tr>
              <td class="text-gray">28/06 10:00</td>
              <td>Heritage Trophy V2</td>
              <td><button class="btn btn-sm btn-outline" onclick="navigate('spec-predict')">Dự đoán</button></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>`;
}

function page_spec_tournament() {
  return `
    <div class="section-title"><i class="fa fa-trophy" style="color:var(--gold)"></i> Thông tin giải đấu & Lịch đua</div>
    ${[
      {name:'Grand Prix 2025', status:'Đang diễn ra', rounds:'8 vòng', period:'01/06–30/06/2025', prize:'₫200,000,000', races:[
        ['Vòng 7','20/06/2025','10:00','Đã kết thúc'],
        ['Vòng 8','28/06/2025','10:00','Sắp diễn ra'],
      ]},
      {name:'Classic Race', status:'Sắp diễn ra', rounds:'6 vòng', period:'01/08–31/08/2025', prize:'₫120,000,000', races:[
        ['Vòng 1','05/08/2025','09:00','Sắp diễn ra'],
      ]},
    ].map(t => `
      <div class="panel" style="margin-bottom:20px">
        <div class="panel-header">
          <h3>${t.name}</h3>
          <div style="display:flex;align-items:center;gap:10px">
            ${badgeHTML(t.status, t.status==='Đang diễn ra'?'green':'blue')}
            <span class="text-gold fw-700">${t.prize}</span>
          </div>
        </div>
        <div class="p-22" style="padding-bottom:0">
          <div style="font-size:13px;color:var(--gray);margin-bottom:14px">${t.rounds} · ${t.period}</div>
        </div>
        <table class="data-table">
          <thead><tr><th>Vòng</th><th>Ngày</th><th>Giờ</th><th>Trạng thái</th><th></th></tr></thead>
          <tbody>
            ${t.races.map(r => `
              <tr>
                <td class="fw-700">${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td>
                <td>${badgeHTML(r[3], r[3]==='Đã kết thúc'?'gray':r[3]==='Đang diễn ra'?'green':'blue')}</td>
                <td><button class="btn btn-sm btn-outline" onclick="navigate('spec-live')">Xem</button></td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>`).join('')}`;
}

function page_spec_live() {
  return `
    <div class="section-title"><i class="fa fa-broadcast-tower" style="color:var(--danger)"></i> Theo dõi kết quả trực tiếp</div>
    <div class="panel">
      <div class="p-22">
        <div class="live-pill"><div class="live-dot"></div>TRỰC TIẾP</div>
        <div class="flex-between" style="margin:12px 0 4px">
          <div>
            <div class="font-serif" style="font-size:20px;color:var(--cream)">Grand Prix 2025 — Vòng 7</div>
            <div class="text-gray" style="font-size:13px;margin-top:3px">Đường đua chính · 1800m · 4 ngựa</div>
          </div>
          <div class="race-timer" id="raceTimer">01:12</div>
        </div>
        <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--gray);margin:10px 0 4px">
          <span>Tiến độ</span><span>67%</span>
        </div>
        <div class="progress-bar-wrap" style="height:8px;margin-bottom:16px">
          <div class="progress-fill" style="width:67%"></div>
        </div>
        <div class="race-track-visual">
          ${[
            {e:'⚡',p:72,n:'Thunder Bolt'},
            {e:'🌪️',p:66,n:'Wind Racer'},
            {e:'🔥',p:59,n:'Fire Storm'},
            {e:'💨',p:53,n:'Silver Breeze'},
          ].map((h,i) => `
            <div class="race-lane">
              <div class="lane-num">${i+1}</div>
              <div class="horse-runner" id="runner${i}" style="left:${h.p}%">${h.e}</div>
              <div class="runner-name">${h.n}</div>
              <div class="lane-divider"></div>
            </div>`).join('')}
        </div>
        <div style="margin-top:14px;font-size:13px;color:var(--gray)">
          Dẫn đầu: <strong class="text-gold">⚡ Thunder Bolt</strong> &nbsp;·&nbsp;
          Dự đoán của bạn: <strong class="text-gold">⚡ Thunder Bolt (đang dẫn 🎉)</strong>
        </div>
      </div>
    </div>`;
}

function page_spec_ranking() {
  return `
    <div class="section-title"><i class="fa fa-list-ol" style="color:var(--gold)"></i> Bảng xếp hạng</div>
    <div class="panel" style="margin-bottom:22px">
      <div class="panel-header"><h3>Bảng xếp hạng ngựa — Grand Prix 2025 (tích lũy)</h3></div>
      ${[
        {r:1,n:'⚡ Thunder Bolt', owner:'Trần Văn Chủ', g:3,s:1,b:0, pts:'340'},
        {r:2,n:'🌪️ Wind Racer',  owner:'Nguyễn Thị B', g:1,s:3,b:1, pts:'200'},
        {r:3,n:'🔥 Fire Storm',  owner:'Lê Minh C',    g:0,s:2,b:3, pts:'110'},
        {r:4,n:'💨 Silver Breeze',owner:'Phạm Đức D',  g:0,s:0,b:2, pts:'40'},
      ].map(u => `
        <div class="lb-row">
          <div class="lb-rank ${u.r<=3?'rank-'+u.r:'rank-n'}">${u.r}</div>
          <div class="lb-info">
            <div class="name">${u.n}</div>
            <div class="sub">Chủ: ${u.owner} &nbsp;·&nbsp; 🥇×${u.g} 🥈×${u.s} 🥉×${u.b}</div>
          </div>
          <div class="lb-score">${u.pts} điểm</div>
        </div>`).join('')}
    </div>`;
}

function page_spec_predict() {
  return `
    <div class="section-title"><i class="fa fa-dice" style="color:var(--gold)"></i> Dự đoán kết quả</div>
    <div class="panel">
      <div class="panel-header"><h3>Grand Prix 2025 — Vòng 8 (14:00 hôm nay)</h3>
        <span class="text-gold" style="font-size:12px;font-weight:600">Còn lại: <strong>1 giờ 42 phút</strong></span>
      </div>
      <div class="p-22">
        <div class="text-gray" style="font-size:13px;margin-bottom:16px">Chọn ngựa bạn nghĩ sẽ về nhất:</div>
        <div class="predict-grid" style="margin-bottom:20px">
          ${[
            {e:'⚡',n:'Thunder Bolt', odds:'2.1'},
            {e:'🌪️',n:'Wind Racer',  odds:'3.5'},
            {e:'🔥',n:'Fire Storm',  odds:'4.2'},
            {e:'💨',n:'Silver Breeze',odds:'6.0'},
          ].map(h => `
            <div class="predict-card" onclick="selectPredict(this,'${h.n}')">
              <span class="horse-emoji">${h.e}</span>
              <div class="horse-name">${h.n}</div>
              <div class="odds-val">${h.odds}x</div>
              <div class="odds-label">Hệ số thưởng</div>
            </div>`).join('')}
        </div>
        <div style="display:flex;gap:10px;align-items:center">
          <button class="btn btn-gold" onclick="submitPredict()"><i class="fa fa-paper-plane"></i> Gửi dự đoán</button>
        </div>
      </div>
    </div>`;
}

function page_spec_my_predictions() {
  return `
    <div class="section-title"><i class="fa fa-history" style="color:var(--gold)"></i> Dự đoán của tôi</div>
    <div class="panel">
      <table class="data-table">
        <thead><tr><th>Vòng đua</th><th>Ngựa dự đoán</th><th>Hệ số</th><th>Kết quả</th><th>Điểm</th></tr></thead>
        <tbody>
          ${[
            ['Grand Prix V7','⚡ Thunder Bolt','2.1x','✅ Đúng','+210đ','green'],
            ['Spring Cup V5','🌪️ Wind Racer', '3.5x','❌ Sai', '0đ',  'gray'],
            ['Grand Prix V6','⚡ Thunder Bolt','2.1x','✅ Đúng','+210đ','green'],
            ['Grand Prix V5','⚡ Thunder Bolt','2.1x','✅ Đúng','+210đ','green'],
            ['Classic V3',   '🔥 Fire Storm', '4.2x','❌ Sai', '0đ',  'gray'],
          ].map(r => `
            <tr>
              <td>${r[0]}</td><td>${r[1]}</td><td class="text-gold">${r[2]}</td>
              <td>${badgeHTML(r[3],r[5]==='green'?'green':'red')}</td>
              <td class="${r[5]==='green'?'text-success fw-700':'text-gray'}">${r[4]}</td>
            </tr>`).join('')}
        </tbody>
      </table>
    </div>`;
}

function page_spec_prizes() {
  return `
    <div class="section-title"><i class="fa fa-gift" style="color:var(--gold)"></i> Thông báo thưởng dự đoán kết quả</div>
    <div class="grid-3" style="margin-bottom:22px">
      ${statCardHTML('fa-coins',     'ic-gold',  '2,100đ', 'Điểm tích lũy',   null)}
      ${statCardHTML('fa-check',     'ic-green', '9/12',   'Dự đoán đúng',    null)}
      ${statCardHTML('fa-trophy',    'ic-blue',  '#4',     'Hạng bảng dự đoán',null)}
    </div>
    <div class="panel">
      <div class="panel-header"><h3>Thông báo thưởng gần đây</h3></div>
      <div class="notif-list">
        ${[
          ['🎉 Dự đoán đúng! Grand Prix Vòng 7 — Thunder Bolt','Bạn nhận được 210 điểm thưởng','20/06/2025','gold','fa-gift'],
          ['🎉 Dự đoán đúng! Grand Prix Vòng 6 — Thunder Bolt','Bạn nhận được 210 điểm thưởng','13/06/2025','gold','fa-gift'],
          ['❌ Dự đoán sai — Spring Cup Vòng 5','Wind Racer về nhì, không phải nhất','15/06/2025','red','fa-times-circle'],
        ].map(n => `
          <div class="notif-item">
            <div class="notif-icon ic-${n[3]}"><i class="fa ${n[4]}"></i></div>
            <div>
              <div class="ni-text">${n[0]}</div>
              <div class="ni-time">${n[1]} · ${n[2]}</div>
            </div>
          </div>`).join('')}
      </div>
    </div>
    <div class="panel">
      <div class="panel-header"><h3>Bảng xếp hạng dự đoán viên</h3></div>
      ${[
        {r:1,n:'Nguyễn Văn Tài',  s:'2,840đ',acc:'81%'},
        {r:2,n:'Trần Thị Linh',   s:'2,610đ',acc:'76%'},
        {r:3,n:'Lê Hoàng Minh',   s:'2,340đ',acc:'72%'},
        {r:4,n:'Vũ Thị Khán (Tôi)',s:'2,100đ',acc:'75%'},
        {r:5,n:'Phạm Đức Anh',    s:'1,980đ',acc:'68%'},
      ].map(u => `
        <div class="lb-row ${u.r===4?'highlight-row':''}">
          <div class="lb-rank ${u.r<=3?'rank-'+u.r:'rank-n'}">${u.r}</div>
          <div class="lb-info">
            <div class="name">${u.n}</div>
            <div class="sub">Tỷ lệ đúng: ${u.acc}</div>
          </div>
          <div class="lb-score">${u.s}</div>
        </div>`).join('')}
    </div>`;
}

/* ──────────────────────────────────────────
   PAGE ROUTER
   ────────────────────────────────────────── */
const PAGE_MAP = {
  'admin-dashboard':     page_admin_dashboard,
  'admin-users':         page_admin_users,
  'admin-roles':         page_admin_roles,
  'admin-tournaments':   page_admin_tournaments,
  'admin-schedule':      page_admin_schedule,
  'admin-races':         page_admin_races,
  'admin-registrations': page_admin_registrations,
  'admin-horses':        page_admin_horses,
  'admin-jockeys':       page_admin_jockeys,
  'admin-referees':      page_admin_referees,
  'admin-results':       page_admin_results,
  'admin-predictions':   page_admin_predictions,
  'owner-dashboard':     page_owner_dashboard,
  'owner-horses':        page_owner_horses,
  'owner-register':      page_owner_register,
  'owner-jockeys':       page_owner_jockeys,
  'owner-jockey-list':   page_owner_jockey_list,
  'owner-schedule':      page_owner_schedule,
  'owner-race-confirm':  page_owner_race_confirm,
  'owner-race-info':     () => page_owner_schedule(),
  'owner-results':       page_owner_results,
  'owner-prizes':        page_owner_prizes,
  'jockey-dashboard':    page_jockey_dashboard,
  'jockey-invites':      page_jockey_invites,
  'jockey-confirm':      page_jockey_invites,
  'jockey-races':        () => stubPage('Cuộc đua được phân công'),
  'jockey-schedule':     () => stubPage('Lịch thi đấu'),
  'jockey-results':      page_jockey_results,
  'jockey-ranking':      page_jockey_ranking,
  'ref-dashboard':       page_ref_dashboard,
  'ref-verify':          page_ref_verify,
  'ref-live':            page_ref_live,
  'ref-violations':      page_ref_violations,
  'ref-confirm':         page_ref_confirm,
  'ref-report':          page_ref_report,
  'spec-dashboard':      page_spec_dashboard,
  'spec-tournament':     page_spec_tournament,
  'spec-live':           page_spec_live,
  'spec-ranking':        page_spec_ranking,
  'spec-predict':        page_spec_predict,
  'spec-my-predictions': page_spec_my_predictions,
  'spec-prizes':         page_spec_prizes,
};

function getPage(id) {
  return PAGE_MAP[id] ? PAGE_MAP[id]() : stubPage(id);
}

/* ──────────────────────────────────────────
   NAVIGATION & STATE
   ────────────────────────────────────────── */
let currentRole = 'Admin';
let currentPage = 'admin-dashboard';
let raceTimerInterval = null;

function renderNav(role) {
  const menu = document.getElementById('navMenu');
  menu.innerHTML = ROLES[role].nav.map(section => `
    <div class="nav-section-label">${section.section}</div>
    ${section.items.map(item => `
      <div class="nav-item ${item.id === currentPage ? 'active' : ''}"
           data-id="${item.id}" onclick="navigate('${item.id}')">
        <i class="fa ${item.icon}"></i> ${item.label}
      </div>`).join('')}
  `).join('');
}

function navigate(id) {
  currentPage = id;
  clearInterval(raceTimerInterval);

  document.getElementById('content').innerHTML = getPage(id);

  // Update active nav highlight
  document.querySelectorAll('.nav-item').forEach(el => {
    el.classList.toggle('active', el.dataset.id === id);
  });

  // Update topbar title
  const allItems = ROLES[currentRole].nav.flatMap(s => s.items);
  const found = allItems.find(i => i.id === id);
  document.getElementById('topbarTitle').textContent = found ? found.label : id;

  // Start timer on live pages
  if (id === 'ref-live' || id === 'spec-live') startRaceTimer();
}

/* ──────────────────────────────────────────
   ACCOUNTS  (username → { role, name, ... })
   ────────────────────────────────────────── */
const ACCOUNTS = {
  'admin':       { password: 'admin123',   role: 'Admin',        displayName: 'Nguyễn Admin' },
  'chunguua':    { password: 'owner123',   role: 'Horse Owner',  displayName: 'Trần Văn Chủ' },
  'leminhky':    { password: 'jockey123',  role: 'Jockey',       displayName: 'Lê Minh Kỵ'  },
  'phamtrongai': { password: 'referee123', role: 'Race Referee', displayName: 'Phạm Thị Trọng' },
  'vuthikan':    { password: 'spec123',    role: 'Spectator',    displayName: 'Vũ Thị Khán' },
};

const ROLE_ICONS = {
  'Admin':        '🛡️',
  'Horse Owner':  '🐴',
  'Jockey':       '👤',
  'Race Referee': '⚖️',
  'Spectator':    '👁️',
};

/* Fill login form when clicking a demo account */
function fillLogin(user, pass) {
  document.getElementById('inputUser').value = user;
  document.getElementById('inputPass').value = pass;
  document.getElementById('inputUser').focus();
}

/* Toggle password visibility */
function togglePassword() {
  const inp = document.getElementById('inputPass');
  const ico = document.querySelector('#togglePass i');
  if (inp.type === 'password') {
    inp.type = 'text';
    ico.className = 'fa fa-eye-slash';
  } else {
    inp.type = 'password';
    ico.className = 'fa fa-eye';
  }
}

/* Main login handler */
function doLogin() {
  const username = document.getElementById('inputUser').value.trim().toLowerCase();
  const password = document.getElementById('inputPass').value;
  const errBox   = document.getElementById('loginError');
  const errMsg   = document.getElementById('loginErrorMsg');

  // Validate
  if (!username || !password) {
    errMsg.textContent = 'Vui lòng nhập đầy đủ tên đăng nhập và mật khẩu.';
    errBox.style.display = 'block';
    return;
  }

  const account = ACCOUNTS[username];
  if (!account) {
    errMsg.textContent = `Tài khoản "${username}" không tồn tại.`;
    errBox.style.display = 'block';
    return;
  }
  if (account.password !== password) {
    errMsg.textContent = 'Mật khẩu không đúng. Vui lòng thử lại.';
    errBox.style.display = 'block';
    return;
  }

  // Success — hide error, hide overlay, load role
  errBox.style.display = 'none';
  document.getElementById('loginOverlay').style.display = 'none';
  loadRole(account.role, account.displayName);
  toast(`👋 Xin chào, ${account.displayName}!`);
}

/* Load a role into the UI after login */
function loadRole(role, displayName) {
  currentRole = role;
  const rd = ROLES[role];

  // Sidebar user info
  document.getElementById('avatarEl').textContent   = displayName.split(' ').map(w => w[0]).slice(-2).join('').toUpperCase();
  document.getElementById('userNameEl').textContent = displayName;
  document.getElementById('userRoleEl').textContent = rd.label;

  // Role badge (replaces old dropdown)
  document.getElementById('roleBadgeIcon').textContent  = ROLE_ICONS[role] || '👤';
  document.getElementById('roleBadgeLabel').textContent = rd.label;

  const firstPage = rd.nav[0].items[0].id;
  currentPage = firstPage;
  renderNav(role);
  navigate(firstPage);
}

/* Logout */
function logout() {
  clearInterval(raceTimerInterval);
  // Reset form
  document.getElementById('inputUser').value = '';
  document.getElementById('inputPass').value = '';
  document.getElementById('loginError').style.display = 'none';
  document.getElementById('loginOverlay').style.display = 'flex';
  document.getElementById('content').innerHTML = '';
  document.getElementById('navMenu').innerHTML = '';
}

/* ──────────────────────────────────────────
   RACE TIMER
   ────────────────────────────────────────── */
function startRaceTimer() {
  let secs = 72;
  raceTimerInterval = setInterval(() => {
    secs++;
    const m = Math.floor(secs / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    const el = document.getElementById('raceTimer');
    if (el) el.textContent = `${m}:${s}`;
    else clearInterval(raceTimerInterval);
  }, 1000);
}

/* ──────────────────────────────────────────
   TOAST
   ────────────────────────────────────────── */
let toastTimeout = null;
function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.style.display = 'block';
  // Force reflow for transition
  el.offsetHeight;
  el.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    el.classList.remove('show');
    setTimeout(() => { el.style.display = 'none'; }, 300);
  }, 3000);
}

/* ──────────────────────────────────────────
   PREDICT SELECT
   ────────────────────────────────────────── */
let _selectedPredict = null;

function selectPredict(el, name) {
  document.querySelectorAll('.predict-card').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
  _selectedPredict = name;
}

function submitPredict() {
  if (!_selectedPredict) {
    toast('⚠️ Hãy chọn một con ngựa trước khi gửi dự đoán');
    return;
  }
  toast(`✅ Đã gửi dự đoán: ${_selectedPredict}`);
  document.querySelectorAll('.predict-card').forEach(c => c.classList.remove('selected'));
  _selectedPredict = null;
}

/* ──────────────────────────────────────────
   INIT
   ────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  // Press Enter on username field moves to password
  document.getElementById('inputUser').addEventListener('keydown', e => {
    if (e.key === 'Enter') document.getElementById('inputPass').focus();
  });
});
