const TestimonialsCard = ({name,text,job})=>{
    return ( 
        <div className="testimonial-card">
            <p className="testimonial-text">"{text}"</p>
        <div className="testimonial-info">
            <h4>{name}</h4>
            <span>{job}</span>

        </div>
        </div>
    )
}
export default TestimonialsCard