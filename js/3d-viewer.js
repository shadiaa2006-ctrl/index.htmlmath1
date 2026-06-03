class Viewer3D {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0xf5f7fa);
        
        // الكاميرا
        const width = this.container.clientWidth;
        const height = this.container.clientHeight;
        this.camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
        this.camera.position.set(0, 0, 8);
        
        // المصيّر
        this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        this.renderer.setSize(width, height);
        this.renderer.shadowMap.enabled = true;
        this.container.appendChild(this.renderer.domElement);
        
        // الإضاءة
        this.setupLighting();
        
        // الشكل الحالي
        this.currentShape = null;
        this.isDragging = false;
        this.previousMousePosition = { x: 0, y: 0 };
        
        // التحكم بالماوس
        this.setupMouseControls();
        
        // المحاور (مرجعية)
        this.addAxes();
        
        // إعادة تحديد الحجم
        window.addEventListener('resize', () => this.onWindowResize());
        
        // بدء الحلقة
        this.animate();
    }
    
    setupLighting() {
        // الإضاءة المحيطة
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
        this.scene.add(ambientLight);
        
        // إضاءة موجهة
        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(10, 20, 10);
        directionalLight.castShadow = true;
        directionalLight.shadow.mapSize.width = 2048;
        directionalLight.shadow.mapSize.height = 2048;
        this.scene.add(directionalLight);
        
        // إضاءة نقطية
        const pointLight = new THREE.PointLight(0x667eea, 0.5);
        pointLight.position.set(-10, 10, 10);
        this.scene.add(pointLight);
    }
    
    addAxes() {
        const axesHelper = new THREE.AxesHelper(5);
        this.scene.add(axesHelper);
    }
    
    setupMouseControls() {
        this.container.addEventListener('mousedown', (e) => {
            this.isDragging = true;
            this.previousMousePosition = { x: e.clientX, y: e.clientY };
        });
        
        this.container.addEventListener('mousemove', (e) => {
            if (this.isDragging && this.currentShape) {
                const deltaX = e.clientX - this.previousMousePosition.x;
                const deltaY = e.clientY - this.previousMousePosition.y;
                
                this.currentShape.rotation.y += deltaX * 0.01;
                this.currentShape.rotation.x += deltaY * 0.01;
                
                this.previousMousePosition = { x: e.clientX, y: e.clientY };
            }
        });
        
        this.container.addEventListener('mouseup', () => {
            this.isDragging = false;
        });
        
        this.container.addEventListener('mouseleave', () => {
            this.isDragging = false;
        });
        
        // التكبير والتصغير
        this.container.addEventListener('wheel', (e) => {
            e.preventDefault();
            if (e.deltaY > 0) {
                this.camera.position.z += 0.5;
            } else {
                this.camera.position.z -= 0.5;
            }
            this.camera.position.z = Math.max(2, Math.min(20, this.camera.position.z));
        });
    }
    
    createCube(size = 4) {
        this.removeCurrentShape();
        
        const geometry = new THREE.BoxGeometry(size, size, size);
        const material = new THREE.MeshStandardMaterial({
            color: 0x667eea,
            metalness: 0.3,
            roughness: 0.4
        });
        
        this.currentShape = new THREE.Mesh(geometry, material);
        this.currentShape.castShadow = true;
        this.currentShape.receiveShadow = true;
        this.scene.add(this.currentShape);
        
        // إضافة حواف للوضوح
        this.addEdges(geometry);
    }
    
    createSphere(radius = 2) {
        this.removeCurrentShape();
        
        const geometry = new THREE.SphereGeometry(radius, 32, 32);
        const material = new THREE.MeshStandardMaterial({
            color: 0x48bb78,
            metalness: 0.3,
            roughness: 0.4
        });
        
        this.currentShape = new THREE.Mesh(geometry, material);
        this.currentShape.castShadow = true;
        this.currentShape.receiveShadow = true;
        this.scene.add(this.currentShape);
    }
    
    createPyramid(base = 4, height = 4) {
        this.removeCurrentShape();
        
        const geometry = new THREE.ConeGeometry(base / 2, height, 4);
        const material = new THREE.MeshStandardMaterial({
            color: 0xf6ad55,
            metalness: 0.3,
            roughness: 0.4
        });
        
        this.currentShape = new THREE.Mesh(geometry, material);
        this.currentShape.castShadow = true;
        this.currentShape.receiveShadow = true;
        this.scene.add(this.currentShape);
        
        this.addEdges(geometry);
    }
    
    createCylinder(radius = 2, height = 4) {
        this.removeCurrentShape();
        
        const geometry = new THREE.CylinderGeometry(radius, radius, height, 32);
        const material = new THREE.MeshStandardMaterial({
            color: 0x764ba2,
            metalness: 0.3,
            roughness: 0.4
        });
        
        this.currentShape = new THREE.Mesh(geometry, material);
        this.currentShape.castShadow = true;
        this.currentShape.receiveShadow = true;
        this.scene.add(this.currentShape);
        
        this.addEdges(geometry);
    }
    
    createCone(radius = 2, height = 4) {
        this.removeCurrentShape();
        
        const geometry = new THREE.ConeGeometry(radius, height, 32);
        const material = new THREE.MeshStandardMaterial({
            color: 0xf56565,
            metalness: 0.3,
            roughness: 0.4
        });
        
        this.currentShape = new THREE.Mesh(geometry, material);
        this.currentShape.castShadow = true;
        this.currentShape.receiveShadow = true;
        this.scene.add(this.currentShape);
        
        this.addEdges(geometry);
    }
    
    createBox(width = 4, depth = 3, height = 4) {
        this.removeCurrentShape();
        
        const geometry = new THREE.BoxGeometry(width, height, depth);
        const material = new THREE.MeshStandardMaterial({
            color: 0x667eea,
            metalness: 0.3,
            roughness: 0.4
        });
        
        this.currentShape = new THREE.Mesh(geometry, material);
        this.currentShape.castShadow = true;
        this.currentShape.receiveShadow = true;
        this.scene.add(this.currentShape);
        
        this.addEdges(geometry);
    }
    
    addEdges(geometry) {
        const edges = new THREE.EdgesGeometry(geometry);
        const line = new THREE.LineSegments(edges, new THREE.LineBasicMaterial({ color: 0x000000, linewidth: 2 }));
        this.currentShape.add(line);
    }
    
    removeCurrentShape() {
        if (this.currentShape) {
            this.scene.remove(this.currentShape);
            this.currentShape = null;
        }
    }
    
    rotate(speed = 0.01) {
        if (this.currentShape && !this.isDragging) {
            this.currentShape.rotation.x += speed;
            this.currentShape.rotation.y += speed;
        }
    }
    
    zoomIn() {
        this.camera.position.z = Math.max(2, this.camera.position.z - 1);
    }
    
    zoomOut() {
        this.camera.position.z = Math.min(20, this.camera.position.z + 1);
    }
    
    resetView() {
        this.camera.position.set(0, 0, 8);
        if (this.currentShape) {
            this.currentShape.rotation.set(0.5, 0.5, 0);
        }
    }
    
    onWindowResize() {
        const width = this.container.clientWidth;
        const height = this.container.clientHeight;
        
        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();
        
        this.renderer.setSize(width, height);
    }
    
    animate() {
        requestAnimationFrame(() => this.animate());
        this.renderer.render(this.scene, this.camera);
    }
}

// إنشاء نسخة عامة
window.viewer3D = null;