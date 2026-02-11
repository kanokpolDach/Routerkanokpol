import profile from'../image/profile.jpg';
 
 
function Student(props){
    return (
        <div  style={{color: 'black', textAlign:'center',backgroundColor:'pink', fontSize:'20px'}}>    
            <img src={profile} alt="pongdonmung" width={500} height={500}/>
            <br/>
            NAME:{props.name}
            <br/>
            NICKNAME:{props.nickname}
            <br/>
            ID: {props.id}
            <br/>
            IG: {props.ig}
            <br/>
        </div>
    )
}
export default Student;