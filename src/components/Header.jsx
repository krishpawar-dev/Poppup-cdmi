import Dropdown from './Dropdown'

function Header(props) {
    return (
        <div>

            <div className="topbar">
                <p>✉ info@cdmi.in</p>
                <p>HAVE ANY QUESTION ? +91 90333 16003</p>
                <p>Select City : Surat</p>
            </div>

            <div className="navbar">
                <h1>CREATIVE</h1>

                <div className="links">
                    <p>HOME</p>

                    <div className="dropdown">
                        <p className="">COURSES ▾</p>

                        <Dropdown data={props.courseData} />
                    </div>

                    <div className="dropdown">
                        <p className="">ACTIVITIES ▾</p>

                        <Dropdown data={props.activitiesData} />
                    </div>

                    <p>BLOG</p>
                    <div className="dropdown">
                        <p className="yellow">KNOW US ▾</p>

                        <Dropdown data={props.knowUsData} />
                    </div>
                    <p>GET IN TOUCH</p>
                    <div className="dropdown">
                        <p className="">STUDENT ZONE ▾</p>

                        <Dropdown data={props.studentZoneData} />
                    </div>
                </div>
            </div>

        </div>
    )
}

export default Header