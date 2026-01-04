
export default class DragChild {
  constructor(containerSelector, options = {}) {
    this.container = document.querySelector(containerSelector);
    this.draggedItem = null;
    this.items = [...this.container.children];
    this.arr = options.arr || [];

    this.onMove = options.onMove || function() {};
    this.onStart = options.onStart || function() {};
    this.onEnd = options.onEnd || function() {};

    this.init();
  }

  moveItem(from, to) {
    const [item] = this.arr.splice(from, 1);
    this.arr.splice(to, 0, item);
    this.onMove(this.arr);
  }

  init() {
    this.items.forEach(item => {
      item.setAttribute('draggable', true);

      item.addEventListener('dragstart', (e) => {
        this.draggedItem = item;
        item.classList.add('dragging');
        this.onStart(item);
      });

      item.addEventListener('dragover', (e) => {
        e.preventDefault();
        if (item === this.draggedItem) return;

        const draggedIndex = [...this.container.children].indexOf(this.draggedItem);
        const targetIndex = [...this.container.children].indexOf(item);

        this.moveItem(draggedIndex, targetIndex);

        if (draggedIndex < targetIndex) {
          this.container.insertBefore(this.draggedItem, item.nextSibling);
        } else {
          this.container.insertBefore(this.draggedItem, item);
        }
      });

      item.addEventListener('dragend', () => {
        this.draggedItem.classList.remove('dragging');
        this.draggedItem = null;
        this.onEnd(this.arr);
      });
    });
  }
}
