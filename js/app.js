// تهيئة التطبيق
document.addEventListener('DOMContentLoaded', () => {
    // إنشاء نسخ من الفئات
    window.viewer3D = new Viewer3D('canvas-container');
    window.calculator = new GeometryCalculator();
    
    // تهيئة الشكل الأول
    window.viewer3D.createCube(4);
    window.currentShape = 'cube';
    updateUI();
    
    // ربط الأحداث
    setupEventListeners();
});

function setupEventListeners() {
    // أزرار الأشكال
    document.querySelectorAll('.shape-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            // إزالة الفئة النشطة
            document.querySelectorAll('.shape-btn').forEach(b => b.classList.remove('active'));
            
            // إضافة الفئة النشطة للزر المختار
            e.target.classList.add('active');
            
            // تحديث الشكل
            const shapeType = e.target.getAttribute('data-shape');
            changeShape(shapeType);
        });
    });
    
    // أزرار التحكم
    document.getElementById('rotate-btn').addEventListener('click', () => {
        // تشغيل التدوير المستمر
        const btn = document.getElementById('rotate-btn');
        if (!btn.classList.contains('rotating')) {
            btn.classList.add('rotating');
            rotateShape();
        } else {
            btn.classList.remove('rotating');
        }
    });
    
    document.getElementById('zoom-in-btn').addEventListener('click', () => {
        window.viewer3D.zoomIn();
    });
    
    document.getElementById('zoom-out-btn').addEventListener('click', () => {
        window.viewer3D.zoomOut();
    });
    
    document.getElementById('reset-btn').addEventListener('click', () => {
        window.viewer3D.resetView();
    });
    
    // مدخلات الأبعاد
    document.getElementById('dimension1').addEventListener('change', () => updateShape());
    document.getElementById('dimension2').addEventListener('change', () => updateShape());
    document.getElementById('dimension3').addEventListener('change', () => updateShape());
    
    // إضافة حدث الإدخال أيضاً (لتحديث فوري)
    document.getElementById('dimension1').addEventListener('input', () => updateShape());
    document.getElementById('dimension2').addEventListener('input', () => updateShape());
    document.getElementById('dimension3').addEventListener('input', () => updateShape());
}

function changeShape(shapeType) {
    window.currentShape = shapeType;
    updateUI();
    updateShape();
}

function updateUI() {
    const shapeType = window.currentShape;
    const shapeInfo = window.calculator.getShapeInfo(shapeType);
    
    if (!shapeInfo) return;
    
    // تحديث العنوان
    document.getElementById('shape-title').textContent = shapeInfo.name;
    
    // إخفاء/إظهار مدخلات الأبعاد
    document.getElementById('dimension2-group').style.display = 
        shapeInfo.dimensions.length > 1 ? 'flex' : 'none';
    document.getElementById('dimension3-group').style.display = 
        shapeInfo.dimensions.length > 2 ? 'flex' : 'none';
    
    // تحديث تسميات المدخلات
    const labels = document.querySelectorAll('.input-group label');
    labels[0].textContent = shapeInfo.dimensions[0] + ':';
    if (shapeInfo.dimensions[1]) {
        labels[1].textContent = shapeInfo.dimensions[1] + ':';
    }
    if (shapeInfo.dimensions[2]) {
        labels[2].textContent = shapeInfo.dimensions[2] + ':';
    }
    
    // تحديث الشرح التعليمي
    document.getElementById('explanation').textContent = shapeInfo.explanation;
    
    // تحديث الصيغ الرياضية
    const formulasHTML = shapeInfo.formulas.map(f => `<p>${f}</p>`).join('');
    document.getElementById('formulas').innerHTML = formulasHTML;
    
    // تعيين القيم الافتراضية بناءً على نوع الشكل
    setDefaultValues(shapeType);
}

function setDefaultValues(shapeType) {
    switch(shapeType) {
        case 'cube':
            document.getElementById('dimension1').value = 4;
            break;
        case 'sphere':
            document.getElementById('dimension1').value = 2;
            break;
        case 'pyramid':
            document.getElementById('dimension1').value = 4;
            document.getElementById('dimension2').value = 4;
            break;
        case 'cylinder':
            document.getElementById('dimension1').value = 2;
            document.getElementById('dimension2').value = 4;
            break;
        case 'cone':
            document.getElementById('dimension1').value = 2;
            document.getElementById('dimension2').value = 4;
            break;
        case 'box':
            document.getElementById('dimension1').value = 4;
            document.getElementById('dimension2').value = 3;
            document.getElementById('dimension3').value = 4;
            break;
    }
}

function updateShape() {
    const shapeType = window.currentShape;
    const dim1 = parseFloat(document.getElementById('dimension1').value) || 1;
    const dim2 = parseFloat(document.getElementById('dimension2').value) || 1;
    const dim3 = parseFloat(document.getElementById('dimension3').value) || 1;
    
    // تحديث النموذج ثلاثي الأبعاد
    switch(shapeType) {
        case 'cube':
            window.viewer3D.createCube(dim1);
            break;
        case 'sphere':
            window.viewer3D.createSphere(dim1);
            break;
        case 'pyramid':
            window.viewer3D.createPyramid(dim1, dim2);
            break;
        case 'cylinder':
            window.viewer3D.createCylinder(dim1, dim2);
            break;
        case 'cone':
            window.viewer3D.createCone(dim1, dim2);
            break;
        case 'box':
            window.viewer3D.createBox(dim1, dim2, dim3);
            break;
    }
    
    // حساب وتحديث النتائج
    const results = window.calculator.getShapeInfo(shapeType).calculate([dim1, dim2, dim3]);
    
    document.getElementById('volume').textContent = `${results.volume} ${results.unit}³`;
    document.getElementById('surface-area').textContent = `${results.surfaceArea} ${results.unit}²`;
    document.getElementById('perimeter').textContent = 
        results.perimeter === '-' ? '-' : `${results.perimeter} ${results.unit}`;
}

let rotationInterval = null;
function rotateShape() {
    if (rotationInterval) return;
    
    rotationInterval = setInterval(() => {
        window.viewer3D.rotate(0.01);
    }, 50);
    
    // إيقاف التدوير بعد 3 ثوان
    setTimeout(() => {
        clearInterval(rotationInterval);
        rotationInterval = null;
        document.getElementById('rotate-btn').classList.remove('rotating');
    }, 3000);
}

// إضافة أسلوب للزر الدوار
const style = document.createElement('style');
style.textContent = `
    .control-btn.rotating {
        animation: spin 2s linear;
    }
    
    @keyframes spin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
    }
`;
document.head.appendChild(style);