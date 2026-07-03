class Strorage<T> {
    constructor(
        public item: T
    ){}

showItem() {
    console.log(this.item);
}

}

const str = new Strorage<string>("myiphone");
const str1 = new Strorage<number>("34");


str.showItem();