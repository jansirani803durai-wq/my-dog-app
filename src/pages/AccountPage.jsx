import { useState } from "react";
import {
  User,
  PawPrint,
  ShoppingBag,
  Settings,
  Camera,
  Shield,
  ArrowRight,
  Bell,
  Globe,
  Lock,
  Plus,
  Gift,
  HelpCircle,
} from "lucide-react";
import "./AccountPage.css";

export default function AccountPage({ cart = [] }) {
  const [activeTab, setActiveTab] = useState("personal");
  const [profileImg, setProfileImg] = useState(null);
  const [emailOn, setEmailOn] = useState(true);
  const [pushOn, setPushOn] = useState(true);
  const [smsOn, setSmsOn] = useState(false);
  const [filter, setFilter] = useState("All Orders");

  const cartOrders = cart.map((item, index) => ({
    status: "CART",
    code: `#CART-${index + 1}`,
    date: "Added Now",
    price: `$${(Number(item.price) * (item.qty || 1)).toFixed(2)}`,
    btn: "View Cart",
    cartItem: item,
  }));

  const filteredOrders =
    filter === "All Orders"
      ? cartOrders
      : cartOrders.filter((order) => order.status === filter);

  return (
    <main className="accountPage">
      <aside className="accountSide">
        <h2>Pawly</h2>

        <div className="avatar">
          <User />
        </div>

        <h3>Welcome back!</h3>
        <p>Pet Parent Account</p>

        <nav>
          <button
            onClick={() => setActiveTab("personal")}
            className={activeTab === "personal" ? "active" : ""}
          >
            <User /> Personal Info
          </button>

          <button
            onClick={() => setActiveTab("pets")}
            className={activeTab === "pets" ? "active" : ""}
          >
            <PawPrint /> My Pets
          </button>

          <button
            onClick={() => setActiveTab("orders")}
            className={activeTab === "orders" ? "active" : ""}
          >
            <ShoppingBag /> Orders History
          </button>

          <button
            onClick={() => setActiveTab("settings")}
            className={activeTab === "settings" ? "active" : ""}
          >
            <Settings /> Settings
          </button>
        </nav>
      </aside>

      <section className="accountMain">
        {activeTab === "personal" && (
          <Personal profileImg={profileImg} setProfileImg={setProfileImg} />
        )}

        {activeTab === "pets" && <Pets />}

        {activeTab === "orders" && (
          <Orders
            filter={filter}
            setFilter={setFilter}
            orders={filteredOrders}
          />
        )}

        {activeTab === "settings" && (
          <SettingsPage
            emailOn={emailOn}
            setEmailOn={setEmailOn}
            pushOn={pushOn}
            setPushOn={setPushOn}
            smsOn={smsOn}
            setSmsOn={setSmsOn}
          />
        )}

        <SmallFooter />
      </section>
    </main>
  );
}

function Personal({ profileImg, setProfileImg }) {
  const uploadPhoto = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setProfileImg(URL.createObjectURL(file));
  };

  return (
    <>
      <h1>Account Settings</h1>
      <p className="subText">Manage your personal details and preferences.</p>

      <div className="profileCard">
        <div className="profileTop">
          <div className="profileImg">
            {profileImg ? <img src={profileImg} alt="" /> : <User />}
            <span>
              <Camera size={15} />
            </span>
          </div>

          <div>
            <h2>Profile Photo</h2>
            <p>Recommended size: 400×400px. JPG or PNG.</p>

            <div className="profileBtns">
              <label className="changeBtn">
                Change
                <input type="file" accept="image/*" hidden onChange={uploadPhoto} />
              </label>

              <b onClick={() => setProfileImg(null)}>Remove</b>
            </div>
          </div>
        </div>

        <div className="formGrid">
          <label>
            FULL NAME
            <input defaultValue="Elena Rodriguez" />
          </label>

          <label>
            EMAIL ADDRESS
            <input defaultValue="elena.r@example.com" />
          </label>

          <label>
            PHONE NUMBER
            <input defaultValue="+1 (555) 123-4567" />
          </label>

          <label>
            PREFERRED NAME
            <input defaultValue="Elena" />
          </label>
        </div>

        <label className="bioLabel">
          BIO
          <textarea defaultValue="Proud pet parent to Oliver the Golden Retriever and Luna the Siamese cat. Passionate about animal wellness and organic treats!" />
        </label>

        <div className="saveRow">
          <span>
            <Shield size={18} /> Your data is securely stored and never shared.
          </span>

          <button onClick={() => alert("Profile saved successfully!")}>
            Save Changes <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </>
  );
}

function Pets() {
  const petImages = [
    "https://images.unsplash.com/photo-1552053831-71594a27632d?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1587300003388-59208cc962cb?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1517849845537-4d257902454a?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?q=80&w=800&auto=format&fit=crop",
  ];

  return (
    <>
      <div className="topRow">
        <div>
          <h1>
            Your Furry <span>Family Members</span>
          </h1>
          <p>Manage your pet's health, schedules, and details all in one warm place.</p>
        </div>

        <button className="addPetBtn" onClick={() => alert("Add New Pet clicked!")}>
          <Plus /> Add New Pet
        </button>
      </div>

      <div className="petsGrid">
        <div className="mainPet">
          <img src={petImages[0]} alt="Cooper" />

          <div>
            <div className="badges">
              <span>DO!</span>
              <b>ACTIVE</b>
            </div>

            <h2>Cooper</h2>

            <div className="petInfoBoxes">
              <div>
                <small>BREED</small>
                <strong>
                  Golden
                  <br />
                  Retriever
                </strong>
              </div>

              <div>
                <small>AGE</small>
                <strong>
                  3 Years
                  <br />
                  Old
                </strong>
              </div>
            </div>
          </div>
        </div>

        <PetSmall img={petImages[1]} name="Luna" text="Labrador • 2y" />
        <PetSmall img={petImages[2]} name="Mochi" text="Maltese Terrier • 5y" />
        <PetSmall img={petImages[3]} name="Bento" text="French Bulldog • 1y" />

        <div
          className="newPetBox"
          onClick={() => alert("New pet add panna modal add pannalam")}
        >
          <div>+</div>
          <h3>New Arrival?</h3>
          <p>Expand your digital pack with a few simple taps.</p>
        </div>
      </div>
    </>
  );
}

function PetSmall({ img, name, text, tag = "DO!" }) {
  return (
    <div className="petSmall">
      <span>{tag}</span>
      <img src={img} alt={name} />
      <h3>{name}</h3>
      <p>{text}</p>
    </div>
  );
}

function Orders({ filter, setFilter, orders }) {
  return (
    <>
      <div className="orderHead">
        <div>
          <h1>Order History</h1>
          <p>Dog, Cat, Small Pets, Shop By Breed la add panna products inga varum.</p>
        </div>

        <select
          className="orderFilter"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option>All Orders</option>
          <option>CART</option>
        </select>
      </div>

      {orders.length === 0 ? (
        <div className="emptyOrder">
          <ShoppingBag size={55} />
          <h2>No cart products yet</h2>
          <p>Dog, Cat, Small Pets, Shop By Breed pages la cart add pannunga.</p>
        </div>
      ) : (
        <div className="orderList">
          {orders.map((order) => (
            <Order key={order.code} {...order} />
          ))}
        </div>
      )}

      <div className="helpGrid">
        <div className="helpCard green">
          <HelpCircle />
          <h3>Need help with an order?</h3>
          <p>
            Our pet care experts are available 24/7 to assist with tracking,
            returns, or product questions.
          </p>
          <b onClick={() => alert("Support contacted!")}>Contact Support →</b>
        </div>

        <div className="helpCard pink">
          <Gift />
          <h3>Refer a Pet Parent</h3>
          <p>
            Give $20, get $20. Share the Pawly love with your friends and their
            furry companions.
          </p>
          <b onClick={() => alert("Referral link copied!")}>Get Referral Link ⤴</b>
        </div>
      </div>
    </>
  );
}

function Order({ status, code, date, price, btn, cartItem }) {
  return (
    <div className="orderCard">
      <span className="status cartStatus">{status}</span>

      <h3>{cartItem?.title || cartItem?.name || code}</h3>

      <p>
        <small>DATE PLACED</small>
        {date}
      </p>

      <strong>
        <small>TOTAL PRICE</small>
        {price}
      </strong>

      <div className="orderImages">
        <img src={cartItem?.img} alt="" />
        <span>x{cartItem?.qty || 1}</span>
      </div>

      <div className="orderBtns">
        <button onClick={() => alert("Cart page la view pannunga")}>{btn}</button>
      </div>
    </div>
  );
}

function SettingsPage({ emailOn, setEmailOn, pushOn, setPushOn, smsOn, setSmsOn }) {
  return (
    <>
      <h1>Settings</h1>
      <p className="subText">Manage your account preferences and security.</p>

      <div className="settingsGrid">
        <div className="settingFull">
          <h2>
            <Bell /> Notification Preferences
          </h2>

          <div className="notifyGrid">
            <Toggle title="Email" text="News and updates" on={emailOn} setOn={setEmailOn} />
            <Toggle title="Push" text="Real-time alerts" on={pushOn} setOn={setPushOn} />
            <Toggle title="SMS" text="Critical pet alerts" on={smsOn} setOn={setSmsOn} />
          </div>
        </div>

        <div className="settingCard">
          <h2>
            <Globe /> Language
          </h2>
          <label>PRIMARY DISPLAY LANGUAGE</label>
          <select className="selectBox">
            <option>English (United States)</option>
            <option>Tamil</option>
          </select>
        </div>

        <div className="settingCard">
          <h2>
            <Lock /> Security
          </h2>
          <p>
            Last updated 3 months ago. We recommend changing your password
            regularly to keep your pet's data safe.
          </p>
          <button onClick={() => alert("Change password clicked!")}>
            Change Password →
          </button>
        </div>
      </div>

      <div className="settingsHelp">
        <div>
          <h2>Need help with your settings?</h2>
          <p>
            Our dedicated support team is here to help you configure your Pawly
            account just the way you like it.
          </p>
        </div>

        <button onClick={() => alert("Help Center opened!")}>Help Center</button>
      </div>
    </>
  );
}

function Toggle({ title, text, on, setOn }) {
  return (
    <div className="toggleItem">
      <div>
        <b>{title}</b>
        <p>{text}</p>
      </div>

      <span onClick={() => setOn(!on)} className={on ? "switch on" : "switch"} />
    </div>
  );
}

function SmallFooter() {
  return (
    <div className="accountFooter">
      <b>Pawly</b>
      <p>© 2024 Pawly Pet Care. Made with love for your furry friends.</p>
      <div>
        <span>Privacy Policy</span>
        <span>Terms of Service</span>
        <span>Help Center</span>
        <span>Contact Us</span>
      </div>
    </div>
  );
}