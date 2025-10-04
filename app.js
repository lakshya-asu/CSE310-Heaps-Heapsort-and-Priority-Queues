// Interactive Heap Learning App JavaScript - Enhanced Version with Task Scheduling

class HeapApp {
    constructor() {
        this.currentSection = 'project';
        this.sections = ['project', 'complete-binary-tree', 'heap-definition', 'heap-types', 'insertion', 'deletion', 'heapsort', 'complexity', 'priority-queue'];
        this.demos = {};
        this.init();
    }

    init() {
        this.setupNavigation();
        this.setupDemos();
        this.renderInitialSections();
    }

    setupNavigation() {
        const navButtons = document.querySelectorAll('.nav-btn');
        navButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const section = btn.dataset.section;
                this.switchSection(section);
            });
        });
    }

    switchSection(sectionId) {
        // Hide current section
        document.querySelector('.content-section.active').classList.remove('active');
        document.querySelector('.nav-btn.active').classList.remove('active');
        
        // Show new section
        document.getElementById(sectionId).classList.add('active');
        document.querySelector(`[data-section="${sectionId}"]`).classList.add('active');
        
        this.currentSection = sectionId;
        this.updateProgress();
        
        // Initialize section-specific content
        this.initializeSection(sectionId);
    }

    updateProgress() {
        const progress = ((this.sections.indexOf(this.currentSection) + 1) / this.sections.length) * 100;
        document.getElementById('progressFill').style.width = `${progress}%`;
    }

    initializeSection(sectionId) {
        switch(sectionId) {
            case 'project':
                this.renderProjectSection();
                break;
            case 'complete-binary-tree':
                this.renderCompleteBinaryTreeSection();
                break;
            case 'heap-definition':
                this.renderHeapDefinitionSection();
                break;
            case 'heap-types':
                this.renderHeapTypesSection();
                break;
            case 'insertion':
                this.initInsertionDemo();
                break;
            case 'deletion':
                this.initDeletionDemo();
                break;
            case 'heapsort':
                this.initHeapsortDemo();
                break;
            case 'complexity':
                this.initComplexityDemo();
                break;
            case 'priority-queue':
                this.initTaskSchedulingDemo();
                break;
        }
    }

    setupDemos() {
        this.setupInsertionDemo();
        this.setupDeletionDemo();
        this.setupHeapsortDemo();
        this.setupComplexityDemo();
        this.setupTaskSchedulingDemo();
    }

    // Heap Utility Class - Enhanced
    static createHeap() {
        return {
            data: [],
            elements: [],
            size: function() { return this.data.length; },
            parent: function(i) { return Math.floor((i - 1) / 2); },
            leftChild: function(i) { return 2 * i + 1; },
            rightChild: function(i) { return 2 * i + 2; },
            swap: function(i, j) {
                [this.data[i], this.data[j]] = [this.data[j], this.data[i]];
                if (this.elements.length > 0) {
                    [this.elements[i], this.elements[j]] = [this.elements[j], this.elements[i]];
                }
            },
            insert: function(value, priority = null) {
                if (priority !== null) {
                    this.data.push(priority);
                    this.elements.push({value, priority});
                } else {
                    this.data.push(value);
                }
                this.bubbleUp(this.data.length - 1);
            },
            bubbleUp: function(index) {
                while (index > 0) {
                    const parentIndex = this.parent(index);
                    if (this.data[parentIndex] >= this.data[index]) break;
                    this.swap(parentIndex, index);
                    index = parentIndex;
                }
            },
            extractMax: function() {
                if (this.data.length === 0) return null;
                const max = this.data[0];
                const maxElement = this.elements.length > 0 ? this.elements[0] : null;
                
                this.data[0] = this.data[this.data.length - 1];
                this.data.pop();
                
                if (this.elements.length > 0) {
                    this.elements[0] = this.elements[this.elements.length - 1];
                    this.elements.pop();
                }
                
                if (this.data.length > 0) {
                    this.bubbleDown(0);
                }
                return maxElement || max;
            },
            bubbleDown: function(index) {
                while (true) {
                    let largest = index;
                    const left = this.leftChild(index);
                    const right = this.rightChild(index);
                    
                    if (left < this.data.length && this.data[left] > this.data[largest]) {
                        largest = left;
                    }
                    if (right < this.data.length && this.data[right] > this.data[largest]) {
                        largest = right;
                    }
                    if (largest === index) break;
                    
                    this.swap(index, largest);
                    index = largest;
                }
            },
            clear: function() {
                this.data = [];
                this.elements = [];
            }
        };
    }

    // Min-Heap for Priority Queue
    static createMinHeap() {
        const minHeap = this.createHeap();
        
        // Override bubbleUp for min-heap
        minHeap.bubbleUp = function(index) {
            while (index > 0) {
                const parentIndex = this.parent(index);
                if (this.data[parentIndex] <= this.data[index]) break;
                this.swap(parentIndex, index);
                index = parentIndex;
            }
        };
        
        // Override bubbleDown for min-heap
        minHeap.bubbleDown = function(index) {
            while (true) {
                let smallest = index;
                const left = this.leftChild(index);
                const right = this.rightChild(index);
                
                if (left < this.data.length && this.data[left] < this.data[smallest]) {
                    smallest = left;
                }
                if (right < this.data.length && this.data[right] < this.data[smallest]) {
                    smallest = right;
                }
                if (smallest === index) break;
                
                this.swap(index, smallest);
                index = smallest;
            }
        };
        
        // Rename for clarity
        minHeap.extractMin = minHeap.extractMax;
        
        return minHeap;
    }

    // Visualization Methods
    renderHeapTree(container, heap, highlightIndices = [], compareIndices = [], visitedIndices = []) {
        container.innerHTML = '';
        if (!heap || heap.length === 0) return;

        const nodeElements = [];

        // Create nodes
        heap.forEach((value, index) => {
            const node = document.createElement('div');
            node.className = 'tree-node';
            node.textContent = value;
            
            if (highlightIndices.includes(index)) node.classList.add('highlight');
            if (compareIndices.includes(index)) node.classList.add('comparing');
            if (visitedIndices.includes(index)) node.classList.add('visited');
            
            const level = Math.floor(Math.log2(index + 1));
            const positionInLevel = index - (Math.pow(2, level) - 1);
            const totalInLevel = Math.pow(2, level);
            
            const levelWidth = container.offsetWidth || 400;
            const nodeWidth = 40;
            const spacing = levelWidth / (totalInLevel + 1);
            
            node.style.left = `${spacing * (positionInLevel + 1) - nodeWidth/2}px`;
            node.style.top = `${level * 70 + 10}px`;
            
            container.appendChild(node);
            nodeElements[index] = node;
        });

        // Create edges
        heap.forEach((_, index) => {
            const leftChild = 2 * index + 1;
            const rightChild = 2 * index + 2;
            
            [leftChild, rightChild].forEach(childIndex => {
                if (childIndex < heap.length) {
                    const edge = document.createElement('div');
                    edge.className = 'tree-edge';
                    
                    const parentNode = nodeElements[index];
                    const childNode = nodeElements[childIndex];
                    
                    const startX = parentNode.offsetLeft + 20;
                    const startY = parentNode.offsetTop + 20;
                    const endX = childNode.offsetLeft + 20;
                    const endY = childNode.offsetTop + 20;
                    
                    const length = Math.sqrt(Math.pow(endX - startX, 2) + Math.pow(endY - startY, 2));
                    const angle = Math.atan2(endY - startY, endX - startX) * 180 / Math.PI;
                    
                    edge.style.width = `${length}px`;
                    edge.style.left = `${startX}px`;
                    edge.style.top = `${startY}px`;
                    edge.style.transform = `rotate(${angle}deg)`;
                    
                    container.appendChild(edge);
                }
            });
        });
    }

    // Task-specific tree rendering with labels
    renderTaskTree(container, tasks, highlightIndices = [], compareIndices = [], visitedIndices = []) {
        container.innerHTML = '';
        if (!tasks || tasks.length === 0) return;

        const nodeElements = [];

        // Create task nodes
        tasks.forEach((task, index) => {
            const node = document.createElement('div');
            node.className = 'task-node';
            
            const nameDiv = document.createElement('div');
            nameDiv.className = 'task-name';
            nameDiv.textContent = task.name;
            
            const priorityDiv = document.createElement('div');
            priorityDiv.className = 'task-priority';
            priorityDiv.textContent = `(${task.priority})`;
            
            node.appendChild(nameDiv);
            node.appendChild(priorityDiv);
            
            if (highlightIndices.includes(index)) node.classList.add('highlight');
            if (compareIndices.includes(index)) node.classList.add('comparing');
            if (visitedIndices.includes(index)) node.classList.add('correct');
            
            const level = Math.floor(Math.log2(index + 1));
            const positionInLevel = index - (Math.pow(2, level) - 1);
            const totalInLevel = Math.pow(2, level);
            
            const levelWidth = container.offsetWidth || 400;
            const nodeWidth = 60;
            const spacing = levelWidth / (totalInLevel + 1);
            
            node.style.left = `${spacing * (positionInLevel + 1) - nodeWidth/2}px`;
            node.style.top = `${level * 80 + 10}px`;
            
            container.appendChild(node);
            nodeElements[index] = node;
        });

        // Create edges
        tasks.forEach((_, index) => {
            const leftChild = 2 * index + 1;
            const rightChild = 2 * index + 2;
            
            [leftChild, rightChild].forEach(childIndex => {
                if (childIndex < tasks.length) {
                    const edge = document.createElement('div');
                    edge.className = 'tree-edge';
                    
                    const parentNode = nodeElements[index];
                    const childNode = nodeElements[childIndex];
                    
                    const startX = parentNode.offsetLeft + 30;
                    const startY = parentNode.offsetTop + 30;
                    const endX = childNode.offsetLeft + 30;
                    const endY = childNode.offsetTop + 30;
                    
                    const length = Math.sqrt(Math.pow(endX - startX, 2) + Math.pow(endY - startY, 2));
                    const angle = Math.atan2(endY - startY, endX - startX) * 180 / Math.PI;
                    
                    edge.style.width = `${length}px`;
                    edge.style.left = `${startX}px`;
                    edge.style.top = `${startY}px`;
                    edge.style.transform = `rotate(${angle}deg)`;
                    
                    container.appendChild(edge);
                }
            });
        });
    }

    renderHeapArray(container, heap, highlightIndices = [], compareIndices = [], sortedIndices = [], visitedIndices = []) {
        container.innerHTML = '';
        if (!heap) return;

        heap.forEach((value, index) => {
            const element = document.createElement('div');
            element.className = 'array-element';
            element.textContent = value;
            element.setAttribute('data-index', index + 1); // 1-based indexing for display
            
            if (highlightIndices.includes(index)) element.classList.add('highlight');
            if (compareIndices.includes(index)) element.classList.add('comparing');
            if (sortedIndices.includes(index)) element.classList.add('sorted');
            if (visitedIndices.includes(index)) element.classList.add('visited');
            
            container.appendChild(element);
        });
    }

    // Section Renderers
    renderInitialSections() {
        this.renderProjectSection();
        this.renderCompleteBinaryTreeSection();
        this.renderHeapDefinitionSection();
        this.renderHeapTypesSection();
    }

    renderProjectSection() {
        // Project section is static HTML, no dynamic rendering needed
    }

    renderCompleteBinaryTreeSection() {
        const completeTree = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
        this.renderHeapTree(document.getElementById('completeTreeView'), completeTree);
        this.renderHeapArray(document.getElementById('completeTreeArrayView'), completeTree);
    }

    renderHeapDefinitionSection() {
        const exampleHeap = [40, 30, 20, 15, 10, 12, 8];
        this.renderHeapTree(document.getElementById('heapDefTreeView'), exampleHeap);
        this.renderHeapArray(document.getElementById('heapDefArrayView'), exampleHeap);
    }

    renderHeapTypesSection() {
        const maxHeap = [40, 30, 25, 20, 15, 10, 8];
        const minHeap = [8, 15, 10, 20, 30, 25, 40];
        
        this.renderHeapTree(document.getElementById('maxHeapTreeView'), maxHeap);
        this.renderHeapArray(document.getElementById('maxHeapArrayView'), maxHeap);
        
        this.renderHeapTree(document.getElementById('minHeapTreeView'), minHeap);
        this.renderHeapArray(document.getElementById('minHeapArrayView'), minHeap);
    }

    // Task Scheduling Demo Setup
    setupTaskSchedulingDemo() {
        const demo = {
            currentStep: 0,
            tasks: [
                {name: 'A', priority: 5},
                {name: 'B', priority: 2},
                {name: 'C', priority: 8},
                {name: 'D', priority: 1},
                {name: 'E', priority: 4}
            ],
            steps: []
        };

        this.demos.taskScheduling = demo;
        this.generateTaskSteps(demo);

        // Event listeners
        document.getElementById('taskNext').addEventListener('click', () => this.nextTaskStep());
        document.getElementById('taskPrev').addEventListener('click', () => this.prevTaskStep());
        document.getElementById('taskReset').addEventListener('click', () => this.resetTaskDemo());
    }

    generateTaskSteps(demo) {
        // Step 0: Initial state
        demo.steps.push({
            step: 0,
            operation: 'Initialize',
            heap: [],
            arrayRepresentation: '[]',
            explanation: 'Starting with an empty min-heap. We will insert tasks one by one: A(5), B(2), C(8), D(1), E(4)',
            bubbleSteps: []
        });

        // Step 1: Insert A(5)
        demo.steps.push({
            step: 1,
            operation: 'Insert A(5)',
            heap: [{name: 'A', priority: 5}],
            arrayRepresentation: '[5]',
            explanation: 'Insert A(5): First element becomes the root of the heap.',
            bubbleSteps: ['Add A at root position', 'No parent to compare - insertion complete']
        });

        // Step 2: Insert B(2)
        demo.steps.push({
            step: 2,
            operation: 'Insert B(2)',
            heap: [{name: 'B', priority: 2}, {name: 'A', priority: 5}],
            arrayRepresentation: '[2, 5]',
            explanation: 'Insert B(2): Add at end, bubble up because 2 < 5. B becomes new root.',
            bubbleSteps: ['Add B at position 2', 'Compare B(2) < A(5)', 'Swap B with A', 'B(2) is now root']
        });

        // Step 3: Insert C(8)
        demo.steps.push({
            step: 3,
            operation: 'Insert C(8)',
            heap: [{name: 'B', priority: 2}, {name: 'A', priority: 5}, {name: 'C', priority: 8}],
            arrayRepresentation: '[2, 5, 8]',
            explanation: 'Insert C(8): Add at next position. No bubbling needed since 8 > 2.',
            bubbleSteps: ['Add C at position 3', 'Compare C(8) ≥ B(2)', 'No swap needed - heap property maintained']
        });

        // Step 4: Insert D(1)
        demo.steps.push({
            step: 4,
            operation: 'Insert D(1)',
            heap: [{name: 'D', priority: 1}, {name: 'B', priority: 2}, {name: 'C', priority: 8}, {name: 'A', priority: 5}],
            arrayRepresentation: '[1, 2, 8, 5]',
            explanation: 'Insert D(1): Add at next spot. Bubble up twice: 1 < 5 → swap, then 1 < 2 → swap. D becomes root.',
            bubbleSteps: ['Add D at position 4', 'Compare D(1) < A(5), swap', 'Compare D(1) < B(2), swap', 'D(1) reaches root']
        });

        // Step 5: Insert E(4)
        demo.steps.push({
            step: 5,
            operation: 'Insert E(4)',
            heap: [{name: 'D', priority: 1}, {name: 'B', priority: 2}, {name: 'E', priority: 4}, {name: 'A', priority: 5}, {name: 'C', priority: 8}],
            arrayRepresentation: '[1, 2, 4, 5, 8]',
            explanation: 'Insert E(4): Add at bottom-right. Bubble up once because 4 < 8, but stop since 4 ≥ 2.',
            bubbleSteps: ['Add E at position 5', 'Compare E(4) < C(8), swap', 'Compare E(4) ≥ D(1), stop']
        });

        // Step 6: ExtractMin
        demo.steps.push({
            step: 6,
            operation: 'ExtractMin D(1)',
            heap: [{name: 'B', priority: 2}, {name: 'A', priority: 5}, {name: 'E', priority: 4}, {name: 'C', priority: 8}],
            arrayRepresentation: '[2, 5, 4, 8]',
            explanation: 'ExtractMin: Remove root D(1). Replace with last element C(8), then heapify down to restore min-heap property.',
            bubbleSteps: ['Save root D(1) - highest priority task', 'Move last element C(8) to root', 'Heapify down: C(8) > B(2), swap', 'Continue until heap property restored'],
            extracted: 'D(1)'
        });

        // Step 7: DecreaseKey C: 8→1
        demo.steps.push({
            step: 7,
            operation: 'DecreaseKey C: 8→1',
            heap: [{name: 'C', priority: 1}, {name: 'A', priority: 5}, {name: 'E', priority: 4}, {name: 'B', priority: 2}],
            arrayRepresentation: '[1, 5, 4, 2]',
            explanation: 'DecreaseKey: Change C\'s priority from 8 to 1. Bubble up to maintain min-heap property. C becomes new root.',
            bubbleSteps: ['Change C\'s key: 8 → 1', 'Compare C(1) < E(4), swap', 'Compare C(1) < B(2), swap', 'C(1) becomes new root - highest priority']
        });
    }

    initTaskSchedulingDemo() {
        this.resetTaskDemo();
    }

    nextTaskStep() {
        const demo = this.demos.taskScheduling;
        if (demo.currentStep < demo.steps.length - 1) {
            demo.currentStep++;
            this.updateTaskDisplay();
        }
    }

    prevTaskStep() {
        const demo = this.demos.taskScheduling;
        if (demo.currentStep > 0) {
            demo.currentStep--;
            this.updateTaskDisplay();
        }
    }

    resetTaskDemo() {
        const demo = this.demos.taskScheduling;
        demo.currentStep = 0;
        this.updateTaskDisplay();
    }

    updateTaskDisplay() {
        const demo = this.demos.taskScheduling;
        const step = demo.steps[demo.currentStep];
        
        // Update step counter
        document.getElementById('taskStepNum').textContent = demo.currentStep;
        
        // Update tree visualization
        this.renderTaskTree(document.getElementById('taskTreeView'), step.heap);
        
        // Update array representation
        document.getElementById('taskArrayDisplay').textContent = `H = ${step.arrayRepresentation}`;
        
        // Create simple array view with priorities
        const priorities = step.heap.map(task => task.priority);
        this.renderHeapArray(document.getElementById('taskArrayView'), priorities);
        
        // Update explanation
        document.getElementById('taskStepExplanation').textContent = step.explanation;
        
        // Show/hide bubble steps
        const bubbleStepsContainer = document.getElementById('taskBubbleSteps');
        const bubbleList = document.getElementById('taskBubbleList');
        
        if (step.bubbleSteps && step.bubbleSteps.length > 0) {
            bubbleStepsContainer.style.display = 'block';
            bubbleList.innerHTML = '';
            step.bubbleSteps.forEach(bubbleStep => {
                const stepDiv = document.createElement('div');
                stepDiv.className = 'bubble-step';
                stepDiv.textContent = bubbleStep;
                bubbleList.appendChild(stepDiv);
            });
        } else {
            bubbleStepsContainer.style.display = 'none';
        }
    }

    // Insertion Demo (keeping existing functionality)
    setupInsertionDemo() {
        const demo = {
            elements: [10, 20, 15, 30, 40],
            currentStep: 0,
            heap: [],
            steps: []
        };

        this.demos.insertion = demo;

        // Generate steps
        const tempHeap = HeapApp.createHeap();
        demo.elements.forEach((element, index) => {
            const beforeHeap = [...tempHeap.data];
            tempHeap.insert(element);
            const afterHeap = [...tempHeap.data];
            
            demo.steps.push({
                step: index + 1,
                action: `Insert ${element}`,
                beforeHeap,
                afterHeap,
                element,
                explanation: this.getInsertionExplanation(element, beforeHeap, afterHeap)
            });
        });

        // Event listeners
        document.getElementById('insertionNext').addEventListener('click', () => this.nextInsertionStep());
        document.getElementById('insertionPrev').addEventListener('click', () => this.prevInsertionStep());
        document.getElementById('insertionReset').addEventListener('click', () => this.resetInsertionDemo());
        document.getElementById('customInsertionStart').addEventListener('click', () => this.startCustomInsertion());
    }

    initInsertionDemo() {
        this.resetInsertionDemo();
    }

    nextInsertionStep() {
        const demo = this.demos.insertion;
        if (demo.currentStep < demo.steps.length) {
            demo.currentStep++;
            this.updateInsertionDisplay();
        }
    }

    prevInsertionStep() {
        const demo = this.demos.insertion;
        if (demo.currentStep > 0) {
            demo.currentStep--;
            this.updateInsertionDisplay();
        }
    }

    resetInsertionDemo() {
        const demo = this.demos.insertion;
        demo.currentStep = 0;
        this.updateInsertionDisplay();
    }

    updateInsertionDisplay() {
        const demo = this.demos.insertion;
        const stepNum = document.getElementById('insertionStepNum');
        const explanation = document.getElementById('insertionExplanation');
        
        stepNum.textContent = demo.currentStep;

        if (demo.currentStep === 0) {
            this.renderHeapTree(document.getElementById('insertionTreeView'), []);
            this.renderHeapArray(document.getElementById('insertionArrayView'), []);
            explanation.textContent = 'Click "Next Step" to begin inserting elements: 10, 20, 15, 30, 40';
        } else {
            const step = demo.steps[demo.currentStep - 1];
            this.renderHeapTree(document.getElementById('insertionTreeView'), step.afterHeap, [step.afterHeap.length - 1]);
            this.renderHeapArray(document.getElementById('insertionArrayView'), step.afterHeap, [step.afterHeap.length - 1]);
            explanation.textContent = step.explanation;
        }
    }

    getInsertionExplanation(element, beforeHeap, afterHeap) {
        if (beforeHeap.length === 0) {
            return `Insert ${element}: First element becomes the root of the heap.`;
        }
        
        const insertIndex = beforeHeap.length;
        let explanation = `Insert ${element} at index ${insertIndex}.`;
        
        if (JSON.stringify(beforeHeap.concat([element])) !== JSON.stringify(afterHeap)) {
            explanation += ` ${element} bubbles up to maintain max-heap property.`;
        } else {
            explanation += ' No bubbling needed - heap property maintained.';
        }
        
        return explanation;
    }

    startCustomInsertion() {
        const input = document.getElementById('customInsertionInput').value;
        const numbers = input.split(',').map(n => parseInt(n.trim())).filter(n => !isNaN(n));
        
        if (numbers.length === 0) {
            alert('Please enter valid numbers separated by commas');
            return;
        }

        const demo = {
            elements: numbers,
            currentStep: 0,
            heap: [],
            steps: []
        };

        this.demos.insertion = demo;

        // Generate steps
        const tempHeap = HeapApp.createHeap();
        demo.elements.forEach((element, index) => {
            const beforeHeap = [...tempHeap.data];
            tempHeap.insert(element);
            const afterHeap = [...tempHeap.data];
            
            demo.steps.push({
                step: index + 1,
                action: `Insert ${element}`,
                beforeHeap,
                afterHeap,
                element,
                explanation: this.getInsertionExplanation(element, beforeHeap, afterHeap)
            });
        });

        this.resetInsertionDemo();
    }

    // Deletion Demo (keeping existing functionality)
    setupDeletionDemo() {
        const demo = {
            initialHeap: [40, 30, 20, 15, 10],
            currentStep: 0,
            steps: [],
            sorted: []
        };

        this.demos.deletion = demo;

        // Generate deletion steps
        const tempHeap = HeapApp.createHeap();
        tempHeap.data = [...demo.initialHeap];
        
        while (tempHeap.size() > 0) {
            const beforeHeap = [...tempHeap.data];
            const max = tempHeap.extractMax();
            const afterHeap = [...tempHeap.data];
            
            demo.steps.push({
                step: demo.steps.length + 1,
                action: `Delete ${max}`,
                beforeHeap,
                afterHeap,
                deletedElement: max,
                explanation: this.getDeletionExplanation(max, beforeHeap, afterHeap)
            });
        }

        // Event listeners
        document.getElementById('deletionNext').addEventListener('click', () => this.nextDeletionStep());
        document.getElementById('deletionPrev').addEventListener('click', () => this.prevDeletionStep());
        document.getElementById('deletionReset').addEventListener('click', () => this.resetDeletionDemo());
    }

    initDeletionDemo() {
        this.resetDeletionDemo();
    }

    nextDeletionStep() {
        const demo = this.demos.deletion;
        if (demo.currentStep < demo.steps.length) {
            demo.currentStep++;
            this.updateDeletionDisplay();
        }
    }

    prevDeletionStep() {
        const demo = this.demos.deletion;
        if (demo.currentStep > 0) {
            demo.currentStep--;
            this.updateDeletionDisplay();
        }
    }

    resetDeletionDemo() {
        const demo = this.demos.deletion;
        demo.currentStep = 0;
        this.updateDeletionDisplay();
    }

    updateDeletionDisplay() {
        const demo = this.demos.deletion;
        const stepNum = document.getElementById('deletionStepNum');
        const explanation = document.getElementById('deletionExplanation');
        
        stepNum.textContent = demo.currentStep;

        if (demo.currentStep === 0) {
            this.renderHeapTree(document.getElementById('deletionTreeView'), demo.initialHeap);
            this.renderHeapArray(document.getElementById('deletionArrayView'), demo.initialHeap);
            this.renderHeapArray(document.getElementById('deletionSortedView'), []);
            explanation.textContent = 'Click "Next Step" to begin deletion process';
        } else {
            const step = demo.steps[demo.currentStep - 1];
            const sorted = demo.steps.slice(0, demo.currentStep).map(s => s.deletedElement).reverse();
            
            this.renderHeapTree(document.getElementById('deletionTreeView'), step.afterHeap);
            this.renderHeapArray(document.getElementById('deletionArrayView'), step.afterHeap);
            this.renderHeapArray(document.getElementById('deletionSortedView'), sorted);
            explanation.textContent = step.explanation;
        }
    }

    getDeletionExplanation(deletedElement, beforeHeap, afterHeap) {
        if (afterHeap.length === 0) {
            return `Delete ${deletedElement}: Heap is now empty. All elements extracted.`;
        }
        
        return `Delete ${deletedElement}: Move last element ${afterHeap[0]} to root, then bubble down to restore heap property.`;
    }

    // Heapsort Demo (keeping existing functionality)
    setupHeapsortDemo() {
        const demo = {
            initialArray: [20, 15, 8, 10, 5, 7, 12],
            currentStep: 0,
            phase: 'build',
            steps: []
        };

        this.demos.heapsort = demo;
        this.generateHeapsortSteps(demo);

        // Event listeners
        document.getElementById('heapsortNext').addEventListener('click', () => this.nextHeapsortStep());
        document.getElementById('heapsortPrev').addEventListener('click', () => this.prevHeapsortStep());
        document.getElementById('heapsortReset').addEventListener('click', () => this.resetHeapsortDemo());
    }

    generateHeapsortSteps(demo) {
        // Phase 1: Build heap using bottom-up heapify
        let arr = [...demo.initialArray];
        const n = arr.length;
        
        demo.steps.push({
            phase: 'build',
            action: 'Initial Array',
            heap: [...arr],
            sorted: [],
            explanation: 'Phase 1: Build Max-Heap using bottom-up heapify'
        });

        // Heapify from last parent to root
        for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
            this.heapifyDown(arr, n, i);
            demo.steps.push({
                phase: 'build',
                action: `Heapify index ${i}`,
                heap: [...arr],
                sorted: [],
                explanation: `Heapified subtree rooted at index ${i}`
            });
        }

        // Phase 2: Extract max repeatedly
        const sorted = [];
        for (let i = n - 1; i > 0; i--) {
            // Move max to end
            [arr[0], arr[i]] = [arr[i], arr[0]];
            sorted.unshift(arr[i]);
            
            demo.steps.push({
                phase: 'sort',
                action: `Extract ${arr[i]}`,
                heap: [...arr.slice(0, i)],
                sorted: [...sorted],
                explanation: `Extract maximum ${arr[i]} and place in sorted position`
            });

            // Restore heap property
            this.heapifyDown(arr, i, 0);
            if (i > 1) {
                demo.steps.push({
                    phase: 'sort',
                    action: `Heapify root`,
                    heap: [...arr.slice(0, i)],
                    sorted: [...sorted],
                    explanation: `Restore heap property after extraction`
                });
            }
        }

        sorted.unshift(arr[0]);
        demo.steps.push({
            phase: 'complete',
            action: 'Complete',
            heap: [],
            sorted: [...sorted],
            explanation: 'Heapsort complete - array is now sorted!'
        });
    }

    heapifyDown(arr, n, i) {
        let largest = i;
        const left = 2 * i + 1;
        const right = 2 * i + 2;

        if (left < n && arr[left] > arr[largest]) {
            largest = left;
        }
        if (right < n && arr[right] > arr[largest]) {
            largest = right;
        }
        if (largest !== i) {
            [arr[i], arr[largest]] = [arr[largest], arr[i]];
            this.heapifyDown(arr, n, largest);
        }
    }

    initHeapsortDemo() {
        this.resetHeapsortDemo();
    }

    nextHeapsortStep() {
        const demo = this.demos.heapsort;
        if (demo.currentStep < demo.steps.length - 1) {
            demo.currentStep++;
            this.updateHeapsortDisplay();
        }
    }

    prevHeapsortStep() {
        const demo = this.demos.heapsort;
        if (demo.currentStep > 0) {
            demo.currentStep--;
            this.updateHeapsortDisplay();
        }
    }

    resetHeapsortDemo() {
        const demo = this.demos.heapsort;
        demo.currentStep = 0;
        this.updateHeapsortDisplay();
    }

    updateHeapsortDisplay() {
        const demo = this.demos.heapsort;
        const phaseElement = document.getElementById('heapsortPhase');
        const explanation = document.getElementById('heapsortExplanation');
        
        if (demo.currentStep === 0) {
            this.renderHeapTree(document.getElementById('heapsortTreeView'), []);
            this.renderHeapArray(document.getElementById('heapsortArrayView'), demo.initialArray);
            phaseElement.textContent = 'Build Heap';
            explanation.textContent = 'Click "Next Step" to begin heapsort process';
        } else {
            const step = demo.steps[demo.currentStep - 1];
            this.renderHeapTree(document.getElementById('heapsortTreeView'), step.heap);
            
            const displayArray = [...step.heap, ...step.sorted];
            const sortedIndices = step.sorted.map((_, i) => step.heap.length + i);
            this.renderHeapArray(document.getElementById('heapsortArrayView'), displayArray, [], [], sortedIndices);
            
            phaseElement.textContent = step.phase === 'build' ? 'Build Heap' : step.phase === 'sort' ? 'Extract & Sort' : 'Complete';
            explanation.textContent = step.explanation;
        }
    }

    // Complexity Analysis Demo (keeping existing functionality)
    setupComplexityDemo() {
        const demo = {
            currentStep: 0,
            method: 'heapify',
            methods: ['heapify', 'insertion'],
            steps: []
        };

        this.demos.complexity = demo;
        this.generateComplexitySteps(demo);

        // Event listeners
        document.getElementById('complexityNext').addEventListener('click', () => this.nextComplexityStep());
        document.getElementById('complexityPrev').addEventListener('click', () => this.prevComplexityStep());
        document.getElementById('complexityReset').addEventListener('click', () => this.resetComplexityDemo());
    }

    generateComplexitySteps(demo) {
        const array = [10, 20, 15, 12, 40, 25, 18];
        
        // Heapify method steps
        demo.steps = [{
            method: 'heapify',
            step: 0,
            explanation: 'Bottom-up Heapify Method: Start with unsorted array, work from bottom up',
            array: [...array],
            highlighted: []
        }];

        // Simulate heapify process
        let arr = [...array];
        const n = arr.length;
        for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
            this.heapifyDown(arr, n, i);
            demo.steps.push({
                method: 'heapify',
                step: demo.steps.length,
                explanation: `Process node at index ${i}: O(height) = O(${Math.floor(Math.log2(n)) - Math.floor(Math.log2(i + 1))}) work`,
                array: [...arr],
                highlighted: [i]
            });
        }

        demo.steps.push({
            method: 'heapify',
            step: demo.steps.length,
            explanation: 'Complete! Total complexity: O(n) - Most nodes are near leaves with minimal work',
            array: [...arr],
            highlighted: []
        });

        // Add insertion method comparison
        demo.steps.push({
            method: 'insertion',
            step: demo.steps.length,
            explanation: 'Insertion Method Comparison: Each of n insertions takes O(log n) time',
            array: [...array],
            highlighted: []
        });

        demo.steps.push({
            method: 'insertion',
            step: demo.steps.length,
            explanation: 'Total: n × O(log n) = O(n log n) - Asymptotically slower than heapify!',
            array: [...arr],
            highlighted: []
        });
    }

    initComplexityDemo() {
        this.resetComplexityDemo();
    }

    nextComplexityStep() {
        const demo = this.demos.complexity;
        if (demo.currentStep < demo.steps.length - 1) {
            demo.currentStep++;
            this.updateComplexityDisplay();
        }
    }

    prevComplexityStep() {
        const demo = this.demos.complexity;
        if (demo.currentStep > 0) {
            demo.currentStep--;
            this.updateComplexityDisplay();
        }
    }

    resetComplexityDemo() {
        const demo = this.demos.complexity;
        demo.currentStep = 0;
        this.updateComplexityDisplay();
    }

    updateComplexityDisplay() {
        const demo = this.demos.complexity;
        const methodElement = document.getElementById('complexityMethod');
        const explanation = document.getElementById('complexityExplanation');
        
        const step = demo.steps[demo.currentStep];
        const method = step.method === 'heapify' ? 'Build-Heap (Bottom-up)' : 'Repeated Insertion';
        
        methodElement.textContent = method;
        explanation.textContent = step.explanation;
        
        this.renderHeapTree(document.getElementById('complexityTreeView'), step.array, step.highlighted);
        this.renderHeapArray(document.getElementById('complexityArrayView'), step.array, step.highlighted);
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new HeapApp();
});