import { node } from "./nodes.js";


export function linkedList() {
    let list = [];

    const append = (val) => {
        let newNode = node(val);
        list.push(newNode);
        shifted();

    }
    const prepend = (val) => {
        let newNode = node(val);
        newNode.nextNode = list[0].value;
        list.unshift(newNode);
    }

    const size = () => list.length;

    // Shifts during append to put the correct nextNode value.
    const shifted = () => {
        let length = size();
        for (let node of list) {
            let index = findIndex(node.value);
            if (index < length - 1) {
                index++;
                node.nextNode = list[index].value;
            }
        }
    }

    const head = () => {
        if (list.length === 0) {
            return undefined;
        }
        else {
            return list[0].value;
        }
    }
    const tail = () => {
        if (list.length === 0) {
            return undefined;
        }
        else {
            return list[list.length - 1].value
        }
    }
    const at = (index) => {
        if (list.length === 0) {
            return undefined;
        }
        else {
            return list[index].value;
        }
    }
    const pop = () => {
        if (list.length === 0) {
            return undefined;
        }
        else {
            return list.splice(0, 1)
        }
    }
    const contains = (val) => {
        let bool = false;
        for (const node of list) {
            if (val === node.value) {
                bool = true;
            }
        }
        return bool;


    }
    const findIndex = (val) => {
        for (let i = 0; i < list.length; i++) {
            let node = list[i].value;
            if (node == val) {
                return i;
            }
        }
        return -1;
    }
    const toString = () => {
        let string = "";
        for (const node of list) {
            if (node.nextNode !== null) {
                string += `(${node.value}) -> `;
            }
            else {
                let index = findIndex(node.value);
                if (index == list.length - 1) {
                    string += `(${node.value}) -> null`
                }

            }

        }
        return console.log(string);
    }
    const printList = () => console.log(list);
    return { append, printList, size, prepend, head, contains, at, tail, pop, findIndex, toString, shifted }
}

