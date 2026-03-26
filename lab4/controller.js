class Controller {
  constructor(model, view) {
    this.model = model;
    this.view = view;

    this.init();
    this.view.update(this.model);
  }

  init() {

    // cifre
    document.querySelectorAll('[data-value]').forEach(btn => {
      btn.addEventListener('click', () => {
        this.model.appendNumber(btn.dataset.value);
        this.view.update(this.model);
      });
    });

    // operatori
    document.querySelectorAll('[data-op]').forEach(btn => {
      btn.addEventListener('click', () => {
        this.model.setOperator(btn.dataset.op);
        this.view.update(this.model);
      });
    });

    // egal
    document.getElementById('equals').addEventListener('click', () => {
      this.model.calculate();
      this.view.update(this.model);
    });

    // clear
    document.getElementById('clear').addEventListener('click', () => {
      this.model.clear();
      this.view.update(this.model);
    });
  }
}

// pornire aplicație
new Controller(new Model(), new View());