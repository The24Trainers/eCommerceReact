function About(props) {
    const { title, desc } = props
    return (
        <>
            <h1>{title}</h1>
            <p>{desc}</p>
        </>
    )
}

export default About