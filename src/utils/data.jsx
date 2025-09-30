export const API_DATA="AIzaSyCwbCUj_SjZYAQnxYiorAGLeblTRucJwno"


export const value_converter=(value)=>{
    if(value>=1000000){
        return Math.floor(value/100000)+"M";
    }
    else if(value>=1000){
        return Math.floor(value/1000)+"k";
    }
    else{
        return value;
    }
}

