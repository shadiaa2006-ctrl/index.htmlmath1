class GeometryCalculator {
    constructor() {
        this.shapes = {
            cube: {
                name: 'المكعب',
                dimensions: ['الضلع (a)'],
                calculate: (dims) => this.calculateCube(dims[0]),
                explanation: 'المكعب هو شكل ثلاثي الأبعاد له ستة وجوه مربعة متساوية.',
                formulas: [
                    'الحجم: V = a³',
                    'مساحة السطح: A = 6a²',
                    'محيط القاعدة: P = 4a'
                ]
            },
            sphere: {
                name: 'الكرة',
                dimensions: ['نصف القطر (r)'],
                calculate: (dims) => this.calculateSphere(dims[0]),
                explanation: 'الكرة هي شكل ثلاثي الأبعاد كروي الشكل، جميع النقاط على سطحها تبعد مسافة متساوية عن المركز.',
                formulas: [
                    'الحجم: V = (4/3)πr³',
                    'مساحة السطح: A = 4πr²'
                ]
            },
            pyramid: {
                name: 'الهرم',
                dimensions: ['قاعدة الهرم (a)', 'ارتفاع الهرم (h)'],
                calculate: (dims) => this.calculatePyramid(dims[0], dims[1]),
                explanation: 'الهرم هو شكل ثلاثي الأبعاد له قاعدة ورؤوس تلتقي عند نقطة واحدة.',
                formulas: [
                    'الحجم: V = (1/3) × مساحة القاعدة × الارتفاع',
                    'للهرم رباعي الأضلاع: V = (1/3) × a² × h'
                ]
            },
            cylinder: {
                name: 'الأسطوانة',
                dimensions: ['نصف القطر (r)', 'الارتفاع (h)'],
                calculate: (dims) => this.calculateCylinder(dims[0], dims[1]),
                explanation: 'الأسطوانة هي شكل ثلاثي الأبعاد له قاعدتان دائريتان متساويتان وسطح منحني.',
                formulas: [
                    'الحجم: V = πr²h',
                    'مساحة السطح: A = 2πr(r + h)',
                    'مساحة القاعدة الواحدة: A = πr²'
                ]
            },
            cone: {
                name: 'المخروط',
                dimensions: ['نصف القطر (r)', 'الارتفاع (h)'],
                calculate: (dims) => this.calculateCone(dims[0], dims[1]),
                explanation: 'المخروط هو شكل ثلاثي الأبعاد له قاعدة دائرية وسطح منحني يلتقي عند نقطة.',
                formulas: [
                    'الحجم: V = (1/3)πr²h',
                    'مساحة السطح (بدون القاعدة): A = πr√(r² + h²)',
                    'مساحة السطح (مع القاعدة): A = πr(r + √(r² + h²))'
                ]
            },
            box: {
                name: 'متوازي المستطيلات',
                dimensions: ['الطول (l)', 'العرض (w)', 'الارتفاع (h)'],
                calculate: (dims) => this.calculateBox(dims[0], dims[1], dims[2]),
                explanation: 'متوازي المستطيلات هو شكل ثلاثي الأبعاد له ستة وجوه مستطيلة.',
                formulas: [
                    'الحجم: V = l × w × h',
                    'مساحة السطح: A = 2(lw + lh + wh)',
                    'القطر: d = √(l² + w² + h²)'
                ]
            }
        };
    }
    
    calculateCube(a) {
        const volume = a * a * a;
        const surfaceArea = 6 * a * a;
        const perimeter = 4 * a;
        
        return {
            volume: volume.toFixed(2),
            surfaceArea: surfaceArea.toFixed(2),
            perimeter: perimeter.toFixed(2),
            unit: 'cm'
        };
    }
    
    calculateSphere(r) {
        const volume = (4/3) * Math.PI * r * r * r;
        const surfaceArea = 4 * Math.PI * r * r;
        
        return {
            volume: volume.toFixed(2),
            surfaceArea: surfaceArea.toFixed(2),
            perimeter: '-',
            unit: 'cm'
        };
    }
    
    calculatePyramid(a, h) {
        const baseArea = a * a;
        const volume = (1/3) * baseArea * h;
        
        // الارتفاع الجانبي
        const slantHeight = Math.sqrt(h * h + (a/2) * (a/2));
        
        // مساحة السطح (قاعدة + 4 مثلثات)
        const triangleArea = (a * slantHeight) / 2;
        const surfaceArea = baseArea + 4 * triangleArea;
        
        const perimeter = 4 * a;
        
        return {
            volume: volume.toFixed(2),
            surfaceArea: surfaceArea.toFixed(2),
            perimeter: perimeter.toFixed(2),
            unit: 'cm'
        };
    }
    
    calculateCylinder(r, h) {
        const volume = Math.PI * r * r * h;
        const surfaceArea = 2 * Math.PI * r * (r + h);
        const perimeter = 2 * Math.PI * r;
        
        return {
            volume: volume.toFixed(2),
            surfaceArea: surfaceArea.toFixed(2),
            perimeter: perimeter.toFixed(2),
            unit: 'cm'
        };
    }
    
    calculateCone(r, h) {
        const volume = (1/3) * Math.PI * r * r * h;
        
        // الارتفاع الجانبي
        const slantHeight = Math.sqrt(r * r + h * h);
        
        // مساحة السطح
        const lateralArea = Math.PI * r * slantHeight;
        const baseArea = Math.PI * r * r;
        const surfaceArea = lateralArea + baseArea;
        
        const perimeter = 2 * Math.PI * r;
        
        return {
            volume: volume.toFixed(2),
            surfaceArea: surfaceArea.toFixed(2),
            perimeter: perimeter.toFixed(2),
            unit: 'cm'
        };
    }
    
    calculateBox(l, w, h) {
        const volume = l * w * h;
        const surfaceArea = 2 * (l * w + l * h + w * h);
        const diagonal = Math.sqrt(l * l + w * w + h * h);
        
        return {
            volume: volume.toFixed(2),
            surfaceArea: surfaceArea.toFixed(2),
            perimeter: diagonal.toFixed(2),
            unit: 'cm'
        };
    }
    
    getShapeInfo(shapeType) {
        return this.shapes[shapeType] || null;
    }
}

// إنشاء نسخة عامة
window.calculator = null;