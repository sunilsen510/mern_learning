import { useAuth } from "../store/auth";

const Service = () => {
    const {services} = useAuth();   // ✅ get services from context

  return (
     <section className='section-services'>
        <div className='container mx-auto'>
            <h2 className='m-3'>Hello Services</h2>
        </div>

        <div className='container mx-auto grid grid-cols-3 gap-5 grid-three-cols'>
            
            {
                services.map((curElem, index) => {
                    const { price, description, provider, service } = curElem;

                    return (<div className='card' key={index}>
                        <div className='card-img'>
                            <img src="/images/design.jpg" alt="our services info" width={300}/>
                        </div>

                        <div className="card-details">
                            <div className="grid grid-two-cols">
                                <p>{provider}</p>
                                <p>{price}</p>
                            </div>
                            <h2>{service}</h2>
                            <p>{description}</p>
                        </div>
                    </div>
                    );
                })
            }
            
        </div>
     </section>
  )
}

export default Service;
