import Student from "./Student";
function Parent(){
  return(
    <center>
      <h2>student management system</h2>
    <Student name="naveen" age={30} isstudent={true}/><br/><br/>
    <Student name="tamil" age={20} isstudent={false}/>
    </center>
  )
}
export default Parent