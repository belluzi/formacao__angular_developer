// decorators
function MinLength(length: number) {
  return (target: any, key: string) => {
    let __value = target[key];

    const getter = () => __value;
    const setter = (value: string) => {
      if (value.length < length) {
        throw new Error(`Tamanho menor do que ${length}`);
      } else {
        __value = value;
      }

      Object.defineProperty(target, key, {
        get: getter,
        set: setter,
      });
    };
  };
}

class Api {
  @MinLength(3)
  name: string;

  constructor(name: string) {
    this.name = name;
  }
}

const api = new Api("us");
console.log(api.name);
