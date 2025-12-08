import dayjs from "dayjs"
import { navIcons, navLinks } from "#constants"


const Navbar = () => {
  return (
    <nav>
        <div className="">
            <img src="/images/logo.svg" alt="logo" />
            <p className="font-bold">Jerick's Portfolio</p>
            {/* Navigation Links */}
            <ul>
                {navLinks.map(({id, name}) => (
                    <li key={id} className="cursor-pointer">
                        <p>
                        {name}
                        </p>
                    </li>
                ))}
            </ul> 
        </div>

        <div className="">
            <ul>
                {navIcons.map(({id, img}) => (
                    <li key={id}>
                        <img src={img} alt={`icon-${id}`} className="icon-hover" />
                    </li>
                ))}
            </ul>

            <time>{dayjs().format("ddd MMM D h:mm A")}</time>
        </div>
    </nav>
  )
}

export default Navbar