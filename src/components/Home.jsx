import Header from "../layout/navigation";
import Footer from "../layout/footer";
import Wizard from "./Wizard"
export default function Home(){
    return (
        <>
        <Header/>
        <div className="maindiv">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="formheading">
                <h1>Metropolitan Calculator</h1>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-md-12">
              <div className="stepform">
                <form id="msform" method="post">
                  <Wizard />
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
        </>
        
    );
};