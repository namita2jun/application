const random =(max: number, min: number) =>
    Math.floor((max- min + 1)* Math.random() + min);

export{ random };