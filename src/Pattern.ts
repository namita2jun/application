class Pattern {
    result=(height: number)=>{
        var rows = height
        var s=""
        for(var i=0; i<=rows-1; i++){
            var j=0
            while(j<=i){
                s+='* '
                j++

            
            s+='\n'
        }
        
        for(i= rows-1; i>=0; i--){
            for(j=0; j<=i-1;j++){
                s+='* '
            }
            s+='\n'
            console.log(s)
        }
        return s
    }
    
}
var obj_pattern = new Pattern();
console.log(obj_pattern.result(10));
