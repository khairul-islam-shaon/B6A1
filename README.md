
## ১) `interface` ও `type` এর মধ্যে পার্থক্য

- **Declaration:**
    - `interface` সাধারণত অবজেক্টের গঠন (object shape) বা ক্লাসের টাইপ নির্ধারণ করতে ব্যবহৃত হয়।
    - `type` দিয়ে primitive, union, intersection, tuple ইত্যাদি বিভিন্ন ধরনের টাইপ define করা যায়।

- **Merging:**
    - একই নামে একাধিক `interface` define করলে TypeScript merge করে নেয়।
    - `type`-এর ক্ষেত্রে একই নামে define conflict দেখা দেয়।

- ** Extend :**
    - `interface` সহজেই `extends` দিয়ে অন্য ইন্টারফেস থেকে extend করা যায়।
    - `type` ইন্টারসেকশন (`&`) বা ইউনিয়ন (`|`) ব্যবহার করে একাধিক টাইপকে combine করা যায়।



## ২) `keyof`  keyword এর ব্যবহার?

`keyof`  একটি TypeScript keyword যা একটি object type-এর সকল key-এর union type প্রদান করে। এটি generics বা type-safe code লিখতে  সাহায্য করে।

উদাহরণ:

```typescript
type Person = {
    name: string;
    age: number;
};

type PersonKeys = keyof Person; // "name" | "age"

function getProperty(obj: Person, key: PersonKeys) {
    return obj[key];
}

const person: Person = { name: "John", age: 30 };

console.log(getProperty(person, "name")); // : John

// getProperty ফাংশনটি type safe: এটি কেবল "name" বা "age" key নিতে পারে।
// যদি ভুল key দেওয়া হয়, তাহলে কম্পাইল‑টাইমে error পাওয়া যায়।
```

---

