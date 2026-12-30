export class Utils{
    static clamp(a:number, min:number = 0, max:number = 1){
        return Math.min(max, Math.max(min, a))
    }

    static invlerp(x:number, y:number, a:number){
        return Utils.clamp((a - x) / (y - x));
    }

    static between(stat:number, min:number ,max:number){
        return stat >= min && stat <= max
    }

    // Manhattan distance
    static distance(x0:number,y0:number,x1:number,y1:number){
        return Math.abs(x1-x0) + Math.abs(y1-y0)
    }

    static weightedRandom(randomFunc:()=>number, options:{
        name: string
        weight: number
    }[]) {
        if(!options.length) return null

        let i
        let weights = [options[0].weight];
    
        for (i = 1; i < options.length; i++)
            weights[i] = options[i].weight + weights[i - 1];
        
        let random = randomFunc() * weights[weights.length - 1];
        
        for (i = 0; i < weights.length; i++)
            if (weights[i] > random)
                break;
        
        return options[i].name;
    }
}