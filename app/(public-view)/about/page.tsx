import React from 'react'

function AboutCompany() {
    return (
        <div
            className="hero min-h-screen min-w-screen"
            style={{
                backgroundImage:
                    "url(https://img.daisyui.com/images/stock/photo-1507358522600-9f71e620c44e.webp)",
            }}
        >
            <div className="hero-overlay"></div>
            <div className="hero-content text-neutral-content text-center">
                <div className="max-w-md">
                    <h1 className="mb-5 text-5xl font-bold">Hello there</h1>
                    <p className="mb-5">
                        Ginawa ko ang platform na ito para tulungan ang common problem ng mga home sellers. to gave opportunity to promote there products. Bla bla
                    </p>
                    <button className="btn btn-primary">Contact Us</button>
                </div>
            </div>
        </div>
    )
}

export default AboutCompany
