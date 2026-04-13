// ============================================
// 大学生课程表 App - 主逻辑
// ============================================

// 模拟课程数据（演示用）
const mockCourses = [
    {
        id: 1,
        name: "高等数学",
        day: 1, // 周一
        timeSlot: 1, // 1-2 节
        location: "教学楼 A-101",
        teacher: "张教授",
        weeks: "1-16 周",
        color: 1
    },
    {
        id: 2,
        name: "大学英语",
        day: 1,
        timeSlot: 3,
        location: "教学楼 B-203",
        teacher: "李老师",
        weeks: "1-16 周",
        color: 2
    },
    {
        id: 3,
        name: "计算机基础",
        day: 2,
        timeSlot: 1,
        location: "实验楼 3-401",
        teacher: "王博士",
        weeks: "1-16 周",
        color: 3
    },
    {
        id: 4,
        name: "数据结构",
        day: 2,
        timeSlot: 3,
        location: "实验楼 3-402",
        teacher: "赵教授",
        weeks: "1-16 周",
        color: 4
    },
    {
        id: 5,
        name: "体育",
        day: 3,
        timeSlot: 5,
        location: "体育馆",
        teacher: "刘教练",
        weeks: "1-16 周",
        color: 5
    },
    {
        id: 6,
        name: "马克思主义原理",
        day: 4,
        timeSlot: 1,
        location: "教学楼 C-105",
        teacher: "陈教授",
        weeks: "1-16 周",
        color: 6
    },
    {
        id: 7,
        name: "线性代数",
        day: 4,
        timeSlot: 3,
        location: "教学楼 A-102",
        teacher: "张教授",
        weeks: "1-16 周",
        color: 1
    },
    {
        id: 8,
        name: "程序设计",
        day: 5,
        timeSlot: 1,
        location: "实验楼 2-301",
        teacher: "孙老师",
        weeks: "1-16 周",
        color: 3
    }
];

// 应用状态
let state = {
    currentWeek: 1,
    totalWeeks: 20,
    courses: [],
    settings: {
        schoolName: "",
        studentId: "",
        password: ""
    }
};

// ============================================
// 初始化
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    loadSettings();
    loadCourses();
    renderSchedule();
    setupEventListeners();
});

// ============================================
// 数据管理
// ============================================
function loadSettings() {
    const saved = localStorage.getItem('courseScheduleSettings');
    if (saved) {
        state.settings = JSON.parse(saved);
        // 填充表单
        document.getElementById('schoolName').value = state.settings.schoolName || '';
        document.getElementById('studentId').value = state.settings.studentId || '';
        document.getElementById('password').value = state.settings.password || '';
    }
}

function saveSettings() {
    state.settings.schoolName = document.getElementById('schoolName').value;
    state.settings.studentId = document.getElementById('studentId').value;
    state.settings.password = document.getElementById('password').value;
    localStorage.setItem('courseScheduleSettings', JSON.stringify(state.settings));
    showToast('✅ 设置已保存');
}

function loadCourses() {
    const saved = localStorage.getItem('courseScheduleCourses');
    if (saved) {
        state.courses = JSON.parse(saved);
    } else {
        // 首次使用，加载模拟数据
        state.courses = mockCourses;
        saveCourses();
    }
}

function saveCourses() {
    localStorage.setItem('courseScheduleCourses', JSON.stringify(state.courses));
}

// ============================================
// 渲染课表
// ============================================
function renderSchedule() {
    const grid = document.getElementById('coursesGrid');
    grid.innerHTML = '';
    
    // 更新周次显示
    document.getElementById('currentWeek').textContent = `第 ${state.currentWeek} 周`;
    
    // 为每个时间段和日期生成格子
    for (let timeSlot = 1; timeSlot <= 5; timeSlot++) {
        for (let day = 1; day <= 7; day++) {
            const cell = document.createElement('div');
            cell.className = 'course-cell';
            cell.style.gridRow = timeSlot;
            cell.style.gridColumn = day;
            
            // 查找该时间段的课程
            const course = state.courses.find(c => 
                c.day === day && 
                c.timeSlot === timeSlot &&
                isCourseInWeek(c, state.currentWeek)
            );
            
            if (course) {
                const card = createCourseCard(course);
                cell.appendChild(card);
            }
            
            grid.appendChild(cell);
        }
    }
}

function createCourseCard(course) {
    const card = document.createElement('div');
    card.className = `course-card color-${course.color}`;
    card.innerHTML = `
        <div class="course-name">${course.name}</div>
        <div class="course-location">${course.location}</div>
    `;
    card.addEventListener('click', () => showCourseDetail(course));
    return card;
}

function isCourseInWeek(course, week) {
    // 简化处理：假设所有课程都在 1-16 周
    // 实际应用中需要解析周次字符串
    return week >= 1 && week <= 16;
}

// ============================================
// 课程详情弹窗
// ============================================
function showCourseDetail(course) {
    document.getElementById('modalCourseName').textContent = course.name;
    document.getElementById('modalLocation').textContent = course.location;
    document.getElementById('modalTeacher').textContent = course.teacher;
    document.getElementById('modalTime').textContent = `第${course.timeSlot * 2 - 1}-${course.timeSlot * 2}节`;
    document.getElementById('modalWeeks').textContent = course.weeks;
    
    document.getElementById('courseModal').classList.add('show');
}

function closeCourseDetail() {
    document.getElementById('courseModal').classList.remove('show');
}

// ============================================
// 页面导航
// ============================================
function switchPage(pageName) {
    const schedulePage = document.querySelector('.schedule-container').parentElement;
    const settingsPage = document.getElementById('settingsPage');
    const navItems = document.querySelectorAll('.nav-item');
    
    if (pageName === 'schedule') {
        schedulePage.style.display = 'block';
        settingsPage.classList.add('hidden');
        navItems[0].classList.add('active');
        navItems[1].classList.remove('active');
    } else if (pageName === 'settings') {
        schedulePage.style.display = 'none';
        settingsPage.classList.remove('hidden');
        navItems[0].classList.remove('active');
        navItems[1].classList.add('active');
    }
}

// ============================================
// 事件监听
// ============================================
function setupEventListeners() {
    // 周次切换
    document.getElementById('prevWeek').addEventListener('click', () => {
        if (state.currentWeek > 1) {
            state.currentWeek--;
            renderSchedule();
        }
    });
    
    document.getElementById('nextWeek').addEventListener('click', () => {
        if (state.currentWeek < state.totalWeeks) {
            state.currentWeek++;
            renderSchedule();
        }
    });
    
    // 底部导航
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', () => {
            switchPage(item.dataset.page);
        });
    });
    
    // 课程详情弹窗
    document.querySelector('.close-btn').addEventListener('click', closeCourseDetail);
    document.getElementById('courseModal').addEventListener('click', (e) => {
        if (e.target.id === 'courseModal') {
            closeCourseDetail();
        }
    });
    
    // 设置页面按钮
    document.getElementById('syncBtn').addEventListener('click', syncFromEduSystem);
    document.getElementById('importBtn').addEventListener('click', importCourses);
    document.getElementById('exportBtn').addEventListener('click', exportCourses);
    document.getElementById('clearBtn').addEventListener('click', clearCourses);
}

// ============================================
// 教务系统对接（模板）
// ============================================
async function syncFromEduSystem() {
    const { schoolName, studentId, password } = state.settings;
    
    if (!schoolName || !studentId || !password) {
        showToast('⚠️ 请先填写完整的教务系统信息');
        return;
    }
    
    showToast('🔄 正在同步课表...');
    
    // ============================================
    // ⚠️ 这里是教务系统对接的关键代码
    // 不同学校需要修改这部分
    // ============================================
    
    try {
        // 示例：调用后端代理接口
        const response = await fetch('/api/sync-courses', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                school: schoolName,
                studentId: studentId,
                password: password
            })
        });
        
        if (response.ok) {
            const data = await response.json();
            state.courses = data.courses;
            saveCourses();
            renderSchedule();
            showToast('✅ 课表同步成功！');
        } else {
            throw new Error('同步失败');
        }
    } catch (error) {
        console.error('同步错误:', error);
        // 演示模式：使用模拟数据
        state.courses = mockCourses;
        saveCourses();
        renderSchedule();
        showToast('⚠️ 使用演示数据（教务系统未配置）');
    }
}

// ============================================
// 导入/导出
// ============================================
function importCourses() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                try {
                    state.courses = JSON.parse(event.target.result);
                    saveCourses();
                    renderSchedule();
                    showToast('✅ 课表导入成功！');
                } catch (error) {
                    showToast('❌ 文件格式错误');
                }
            };
            reader.readAsText(file);
        }
    });
    input.click();
}

function exportCourses() {
    const data = JSON.stringify(state.courses, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `课表_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('✅ 课表已导出');
}

function clearCourses() {
    if (confirm('确定要清空所有课表数据吗？')) {
        state.courses = [];
        saveCourses();
        renderSchedule();
        showToast('🗑️ 课表已清空');
    }
}

// ============================================
// Toast 提示
// ============================================
function showToast(message) {
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(0, 0, 0, 0.8);
        color: white;
        padding: 12px 24px;
        border-radius: 24px;
        font-size: 14px;
        z-index: 2000;
        animation: fadeIn 0.3s;
    `;
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'fadeOut 0.3s';
        setTimeout(() => toast.remove(), 300);
    }, 2000);
}

// 添加动画样式
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; transform: translateX(-50%) translateY(-10px); }
        to { opacity: 1; transform: translateX(-50%) translateY(0); }
    }
    @keyframes fadeOut {
        from { opacity: 1; transform: translateX(-50%) translateY(0); }
        to { opacity: 0; transform: translateX(-50%) translateY(-10px); }
    }
`;
document.head.appendChild(style);
