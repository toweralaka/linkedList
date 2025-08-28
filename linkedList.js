class LinkedList {
    constructor(){
        this.headNode = null;
    }

    append = (value)=>{
        if(this.headNode == null){
            this.headNode = new Node(value)
        }else{
            this.tail().nextNode = new Node(value);
        }
    }

    prepend = (value)=>{
        if(this.headNode == null){
            this.headNode = new Node(value)
        }else{
            let newNode = new Node(value);
            newNode.nextNode = this.headNode;
            this.headNode = newNode;
        }
    }

    size = ()=>{
        let count = 0;
        let currentNode = this.headNode;
        while (currentNode != null){
            count++;
            let tempNode = currentNode.nextNode;
            currentNode = tempNode;
        }
        return count
    }
    head = ()=>{
        return this.headNode
        
    }
    tail = ()=>{
        if(this.headNode == null){
            return this.headNode;
        }else{
            let currentNode = this.headNode;
            let followNode = currentNode.nextNode;
            while (followNode != null){
                currentNode = followNode;
                let tempNode = followNode.nextNode;
                followNode = tempNode;
            }
            if(followNode == null){
                return currentNode;
            }
        }
    }
    at = (index)=>{
        let count = 0;
        let currentNode = this.headNode;
        while (currentNode != null){
            if(count == index){
                return currentNode.value;
            }
            let tempNode = currentNode.nextNode;
            currentNode = tempNode;
            count++;
        }
        // wip throw error if index exceeds
        return false
    }
    pop = ()=>{
        if(this.headNode == null || this.headNode.nextNode == null){
            let oldHead = this.headNode;
            this.headNode = null;
            return oldHead;
        }
        let previousNode = this.headNode;
        let currentNode = this.headNode.nextNode;
        while (currentNode != null){
            let oldPrevious = previousNode;
            previousNode = currentNode;
            currentNode = previousNode.nextNode;
            if(currentNode == null){
                oldPrevious.nextNode = null;
                return previousNode;
            }
        }

    }
    contains = (value)=>{
        let currentNode = this.headNode;
        while (currentNode != null){
            if(currentNode.value == value){
                return true;
            }
            let tempNode = currentNode.nextNode;
            currentNode = tempNode;
        }
        return false
    }
    find = (value)=>{
        let count = 0;
        let currentNode = this.headNode;
        while (currentNode != null){
            if(currentNode.value == value){
                return count;
            }
            let tempNode = currentNode.nextNode;
            currentNode = tempNode;
            count++;
        }
        return null
    }
    toString = ()=>{
        let theString = null;
        let currentNode = this.headNode;
        while (currentNode != null){
            theString = theString == null ? `(${currentNode.value})->` : `${theString}(${currentNode.value})->`;
            let tempNode = currentNode.nextNode;
            currentNode = tempNode;
        }
        return theString==null ? theString : `${theString}null`;
        //( value ) -> ( value ) -> ( value ) -> null
    }

    insertAt = (value, index)=>{
        let count = 0;
        if(index==0){
            if(this.headNode == null){
                this.headNode = new Node(value);
                return this.headNode;
            }
            let newNode = new Node(value);
            newNode.nextNode = this.headNode;
            this.headNode = newNode;
            return this.headNode;
        }
        let currentNode = this.headNode;
        while (currentNode != null){
            count++;
            if(count == index){
                let tempNode = new Node(value);
                let oldNext = currentNode.nextNode;
                currentNode.nextNode = tempNode;
                tempNode.nextNode = oldNext;
                return currentNode.nextNode;
            }
            let tempNextNode = currentNode.nextNode;
            currentNode = tempNextNode;
        }
        // wip throw error if index exceeds
        return false
    }
    removeAt = (index)=>{
        let count = 0;
        if(index==0){
            if(this.headNode == null){return null}
            let oldHead = this.headNode;
            let newHead = this.headNode.nextNode;
            this.headNode = newHead;
            return oldHead;
        }
        let previousNode = this.headNode;
        let currentNode = this.headNode.nextNode;
        while (currentNode != null){
            count++;
            if(count == index){
                let tempNextNode = currentNode.nextNode;
                previousNode.nextNode = tempNextNode;
                return currentNode.value;
            }
            previousNode = currentNode;
            currentNode = previousNode.nextNode;
        }
        // wip throw error if index exceeds
        return false
    }
}

class Node {
    constructor(value=null, nextNode=null){
        this.value = value;
        this.nextNode = nextNode;
    }
}


export {LinkedList};