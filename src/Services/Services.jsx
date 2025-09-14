import React, { useEffect, useState } from 'react';
import ServiceCard from './ServiceCard';
import ServiceCard from './../Home/ServiceCard';

const Services = () => {
    const [services,setServices] = useState([]);
    console.log(services);
   useEffect(() => {
    fetch("http://127.0.0.1:8000/service")
      .then((res) => res.json())
      .then((data) => setServices(data))
      .catch((err) => console.error("Error fetching services:", err));
  }, []);
    
    return (
        <div className='max-w-8/12 mx-auto'>
            <div className='text-center mt-20'>
                <h2 className='text-4xl font-bold text-[#007E85]'>Services we provide </h2>
                <p className='text-[#555555] mt-4'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris at nunc feugiat, pretium quam malesuada, luctus ex. Duis eu dui rhoncus, faucibus diam ac, iaculis urna. Phasellus pellentesque dui in suscipit eleifend.</p>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-3  gap-6 mt-10'>
                {
                    services.map(service => <ServiceCard
                        key={service.id}
                        service={service}
                    ></ServiceCard>)
                }
                
            </div>
        </div>
    );
};

export default Services;