const majorArcana = [
    { name: '愚者', image: 'tarot-00.png', keywords: ['新开始', '冒险', '纯真'], meaning: '代表新的开始和无限可能，鼓励勇敢迈出第一步' },
    { name: '魔术师', image: 'tarot-01.png', keywords: ['创造力', '技能', '资源'], meaning: '拥有实现愿望的能力和资源，相信自己的力量' },
    { name: '女祭司', image: 'tarot-02.png', keywords: ['直觉', '智慧', '神秘'], meaning: '倾听内心的声音，相信直觉的指引' },
    { name: '皇后', image: 'tarot-03.png', keywords: ['丰饶', '母性', '滋养'], meaning: '代表丰收和富足，学会接纳和给予爱' },
    { name: '皇帝', image: 'tarot-04.png', keywords: ['权威', '结构', '领导'], meaning: '建立秩序和稳定，展现领导力和责任感' },
    { name: '教皇', image: 'tarot-05.png', keywords: ['传统', '信仰', '教导'], meaning: '寻求智慧和指导，尊重传统和权威' },
    { name: '恋人', image: 'tarot-06.png', keywords: ['爱', '关系', '选择'], meaning: '关于爱与关系的选择，需要真诚和沟通' },
    { name: '战车', image: 'tarot-07.png', keywords: ['意志', '胜利', '前进'], meaning: '坚定意志，克服障碍，迈向成功' },
    { name: '力量', image: 'tarot-08.png', keywords: ['勇气', '耐心', '内在力量'], meaning: '内心的力量比外在更强大，温柔而坚定' },
    { name: '隐士', image: 'tarot-09.png', keywords: ['内省', '孤独', '智慧'], meaning: '需要独处和反思，在沉默中寻找答案' },
    { name: '命运之轮', image: 'tarot-10.png', keywords: ['变化', '命运', '周期'], meaning: '接受命运的变化，顺应自然的规律' },
    { name: '正义', image: 'tarot-11.png', keywords: ['公正', '真相', '平衡'], meaning: '追求公平和真理，保持内心的平衡' },
    { name: '倒吊人', image: 'tarot-12.png', keywords: ['牺牲', '放手', '新视角'], meaning: '放下执念，换个角度看问题' },
    { name: '死神', image: 'tarot-13.png', keywords: ['结束', '转变', '重生'], meaning: '旧事物的结束意味着新事物的开始' },
    { name: '节制', image: 'tarot-14.png', keywords: ['平衡', '耐心', '调和'], meaning: '保持适度和平衡，循序渐进' },
    { name: '恶魔', image: 'tarot-15.png', keywords: ['诱惑', '束缚', '阴影'], meaning: '认清内心的恐惧和欲望，摆脱束缚' },
    { name: '塔', image: 'tarot-16.png', keywords: ['突变', '破坏', '觉醒'], meaning: '突如其来的变化带来新的觉醒' },
    { name: '星星', image: 'tarot-17.png', keywords: ['希望', '灵感', '宁静'], meaning: '保持希望和信念，灵感将指引方向' },
    { name: '月亮', image: 'tarot-18.png', keywords: ['幻觉', '恐惧', '潜意识'], meaning: '面对内心的恐惧，看清真相' },
    { name: '太阳', image: 'tarot-19.png', keywords: ['喜悦', '成功', '活力'], meaning: '充满活力和喜悦，迎接光明的未来' },
    { name: '审判', image: 'tarot-20.png', keywords: ['重生', '觉醒', '召唤'], meaning: '倾听内心的召唤，做出正确的选择' },
    { name: '世界', image: 'tarot-21.png', keywords: ['完成', '整合', '成就'], meaning: '一个阶段的圆满结束，准备迎接新的旅程' }
];

function drawCard() {
    const cardContainer = document.getElementById('card-container');
    const cardResult = document.getElementById('card-result');
    const drawBtn = document.getElementById('draw-btn');
    
    if (!cardContainer || !cardResult || !drawBtn) return;
    
    cardContainer.style.transform = 'scale(0)';
    cardResult.style.opacity = '0';
    
    setTimeout(() => {
        const randomIndex = Math.floor(Math.random() * majorArcana.length);
        const card = majorArcana[randomIndex];
        
        const cardElement = cardContainer.querySelector('.tarot-card');
        cardElement.innerHTML = `
            <img src="assets/images/${card.image}" alt="${card.name}" class="card-image">
            <div class="card-name">${card.name}</div>
            <div class="card-keywords">
                ${card.keywords.map(k => `<span>${k}</span>`).join('')}
            </div>
        `;
        
        cardResult.innerHTML = `
            <h3>${card.name}</h3>
            <p>${card.meaning}</p>
        `;
        
        cardContainer.style.transform = 'scale(1)';
        cardResult.style.opacity = '1';
    }, 500);
}

function initTarotPage() {
    const drawBtn = document.getElementById('draw-btn');
    if (drawBtn) {
        drawBtn.addEventListener('click', drawCard);
    }
    
    const dayTabs = document.querySelectorAll('.day-tab');
    const dayContents = document.querySelectorAll('.day-content');
    
    dayTabs.forEach((tab, index) => {
        tab.addEventListener('click', () => {
            dayTabs.forEach(t => t.classList.remove('active'));
            dayContents.forEach(c => c.classList.remove('active'));
            
            tab.classList.add('active');
            dayContents[index].classList.add('active');
        });
    });
}

function initDeliveryPage() {
    const sectionTabs = document.querySelectorAll('.section-tab');
    const sectionContents = document.querySelectorAll('.section-content');
    
    sectionTabs.forEach((tab, index) => {
        tab.addEventListener('click', () => {
            sectionTabs.forEach(t => t.classList.remove('active'));
            sectionContents.forEach(c => c.classList.remove('active'));
            
            tab.classList.add('active');
            sectionContents[index].classList.add('active');
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initTarotPage();
    initDeliveryPage();
    
    const cards = document.querySelectorAll('.project-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px)';
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
        });
    });
});