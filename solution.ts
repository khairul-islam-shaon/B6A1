const formatValue = (
    value: number | string | boolean
): number | string | boolean => {
    if (typeof value === "string") {
        return value.toUpperCase();
    }
    if (typeof value === "number") {
        return value * 10;
    }

    return !value;
};

const getLength = (value: string | any[]): number => {
    if (typeof value === "string") return value.length;
    if (Array.isArray(value)) {
        return value.length;
    }
    return 0;
};

class Person {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }

    getDetails(): string {
        return `Name: ${this.name}, Age: ${this.age}`;
    }
}

type Item = {
    title: string;
    rating: number;
};

const filterByRating = (items: Item[]): Item[] => {
    return items.filter((item) => item.rating >= 4);
};

type User = {
    id: number;
    name: string;
    email: string;
    isActive: boolean;
};

const filterActiveUsers = (users: User[]): User[] => {
    return users.filter((user) => user.isActive);
};


interface Book {
    title: string;
    author: string;
    publishedYear: number;
    isAvailable: boolean;
}

const printBookDetails = (book: Book): string => {
    const available = book.isAvailable ? 'Yes' : 'No';
    return `Title: ${book.title}, Author: ${book.author}, Published Year: ${book.publishedYear}, Available: ${available}`;
}



const getUniqueValues = (arr1: (string | number)[], arr2: (string | number)[]): (string | number)[] => {
    const result: (string | number)[] = []


    const isDuplicate = (arr: (string | number)[], value: (string | number)): boolean => {
        for (let i = 0; i < arr.length; i++) {
            if (arr[i] === value) {
                return true
            }
        }
        return false
    }


    for (let i = 0; i < arr1.length; i++) {
        if (!isDuplicate(result, arr1[i])) {
            result.push(arr1[i])
        }


    }

    for (let i = 0; i < arr2.length; i++) {
        if (!isDuplicate(result, arr2[i])) {
            result.push(arr2[i])
        }
    }
    return result
}



type Product = {
    name: string;
    price: number;
    quantity: number;
    discount?: number;
}

const calculateTotalPrice =(products:Product[]):number=>{
    const total =products.map(product=>{
        const basePrice = product.price * product.quantity;
        const discount = product.discount ? (basePrice * product.discount) / 100 : 0;
        return basePrice - discount;
    }).reduce((sum, price) => sum + price, 0);
    return total;
}