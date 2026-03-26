class View {
  constructor() {
    this.result = document.getElementById('result');
    this.expression = document.getElementById('expression');
  }

  update(model) {
    this.result.textContent = model.displayValue;
    this.expression.textContent = model.expression;
  }
}