class Measurement{
    constructor(quantity, unit){
        this._quantity = quantity;
        this._unit = unit;
    }

    equals(other){
        return this.quantityInBase() == other.quantityInBase()
                && this._unit.hasSameBaseUnit(other._unit);
    }

    quantityInBase(){
        return this._unit.value(this._quantity);
    }

    add(other) {
        totalInBase = this.quantityInBase() + other.quantityInBase()
        return this._unit.getMeasurementInBase(totalInBase);
    }
}

module.exports = {Measurement};

