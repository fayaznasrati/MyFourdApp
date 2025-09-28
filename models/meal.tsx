class Meal {
  constructor(
    public id: string,
    public categoryIds: string[],   // ✅ array of strings
    public title: string,
    public affordability: string,
    public complexity: string,
    public imageURL: string,
    public duration: number,        // ✅ number, not string
    public ingredients: string[],   // ✅ array of strings
    public steps: string[],         // ✅ array of strings
    public isGlutenFree: boolean,
    public isVegan: boolean,
    public isVegetarian: boolean,
    public isLactoseFree: boolean
  ) {}
}

export default Meal;
