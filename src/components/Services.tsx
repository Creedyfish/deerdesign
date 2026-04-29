import styles from "./Services.module.css";

const services = [
  {
    id: "divorce-separation",
    title: "Divorce & Separation",
    description:
      "Steady, strategic guidance through divorce, with a focus on protecting your future at every stage.",
    icon: (
      <svg width="58" height="42" viewBox="0 0 58 42" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M17.3166 10.428C19.92 10.428 22.0306 8.3175 22.0306 5.71402C22.0306 3.11054 19.92 1 17.3166 1C14.7131 1 12.6025 3.11054 12.6025 5.71402C12.6025 8.3175 14.7131 10.428 17.3166 10.428Z" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M23.2432 27.4152H24.8251C25.9522 27.4152 26.8654 26.5021 26.8654 25.375V19.4539C26.8654 15.3581 23.5452 12.038 19.4494 12.038H15.1855C11.0897 12.038 7.76953 15.3581 7.76953 19.4539V25.375C7.76953 26.5021 8.68272 27.4152 9.80981 27.4152H11.3905" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M11.3901 31.9342V18.14" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M23.2427 18.14V31.9342" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M40.6027 10.428C43.2062 10.428 45.3167 8.3175 45.3167 5.71402C45.3167 3.11054 43.2062 1 40.6027 1C37.9992 1 35.8887 3.11054 35.8887 5.71402C35.8887 8.3175 37.9992 10.428 40.6027 10.428Z" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M46.6781 27.4152H48.1107C49.2378 27.4152 50.151 26.5021 50.151 25.375V21.5859C50.151 16.3124 45.8765 12.038 40.6031 12.038C35.3296 12.038 31.0552 16.3124 31.0552 21.5859V25.375C31.0552 26.5021 31.9684 27.4152 33.0954 27.4152H34.5281" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M33.9795 31.9342L35.6601 18.14" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M45.5474 18.14L47.2292 31.9342" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M7.37086 39.5737H50.5504C50.8278 39.5737 51.0523 39.7981 51.0523 40.0755V40.4974C51.0523 40.9147 51.5318 41.1497 51.8608 40.8935L56.7265 37.1232C56.9862 36.9222 56.9862 36.5309 56.7265 36.3299L51.8608 32.5596C51.5318 32.3046 51.0523 32.5397 51.0523 32.9557V33.3776C51.0523 33.655 50.8278 33.8795 50.5504 33.8795H7.37086C7.0935 33.8795 6.86902 33.655 6.86902 33.3776V32.9557C6.86902 32.5385 6.38951 32.3034 6.06043 32.5596L1.1948 36.3299C0.935066 36.5309 0.935066 36.9222 1.1948 37.1232L6.06043 40.8935C6.38951 41.1485 6.86902 40.9135 6.86902 40.4974V40.0755C6.86902 39.7981 7.0935 39.5737 7.37086 39.5737Z" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    id: "high-asset-divorce",
    title: "High-Asset Divorce",
    description:
      "Sophisticated representation for divorces involving substantial assets, complex finances, and long-term financial interests.",
    icon: (
      <svg width="47" height="42" viewBox="0 0 47 42" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M21.0497 22.998H3.34674C2.70371 22.998 2.44688 22.1671 2.97875 21.8049L20.0271 10.1767C20.4613 9.88057 21.0487 10.1911 21.0487 10.7162V22.998H21.0497Z" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M5.46143 22.9979H21.0503V40.9998H6.115C5.75467 40.9998 5.46143 40.7066 5.46143 40.3463V22.9979Z" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M14.0474 26.6942H9.6775C9.31654 26.6942 9.02393 26.9868 9.02393 27.3478V30.2678C9.02393 30.6287 9.31654 30.9213 9.6775 30.9213H14.0474C14.4084 30.9213 14.701 30.6287 14.701 30.2678V27.3478C14.701 26.9868 14.4084 26.6942 14.0474 26.6942Z" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M21.0501 40.9999H17.605V27.3478C17.605 26.9865 17.8973 26.6942 18.2585 26.6942H21.0501" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M25.4487 22.998H43.1507C43.7937 22.998 44.0506 22.1671 43.5187 21.8049L26.4703 10.1767C26.0362 9.88057 25.4487 10.1911 25.4487 10.7162V22.998Z" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M40.3835 40.9999H25.4482V22.998L41.0371 22.998V40.3463C41.0371 40.7066 40.7439 40.9999 40.3835 40.9999Z" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M32.4506 30.9203H36.8206C37.1815 30.9203 37.4741 30.6277 37.4741 30.2667V27.3467C37.4741 26.9858 37.1815 26.6932 36.8206 26.6932H32.4506C32.0897 26.6932 31.7971 26.9858 31.7971 27.3467V30.2667C31.7971 30.6277 32.0897 30.9203 32.4506 30.9203Z" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M25.4482 40.9998H28.8934V27.3477C28.8934 26.9864 28.6011 26.6941 28.2398 26.6941H25.4482" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M5.57419 5.51557C6.82113 5.51557 7.83198 4.50473 7.83198 3.25779C7.83198 2.01085 6.82113 1 5.57419 1C4.32725 1 3.31641 2.01085 3.31641 3.25779C3.31641 4.50473 4.32725 5.51557 5.57419 5.51557Z" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M8.41255 13.6535H8.48347C9.40249 13.6535 10.1471 12.9089 10.1471 11.9899V9.83945C10.1471 7.87779 8.5563 6.28699 6.59463 6.28699H4.55247C2.5908 6.28699 1 7.87779 1 9.83945V11.9899C1 12.9089 1.74461 13.6535 2.66363 13.6535H2.73455" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M2.73486 15.8184V9.21082" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M8.4126 9.21082V15.8184" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M40.9243 5.51557C42.1712 5.51557 43.1821 4.50473 43.1821 3.25779C43.1821 2.01085 42.1712 1 40.9243 1C39.6773 1 38.6665 2.01085 38.6665 3.25779C38.6665 4.50473 39.6773 5.51557 40.9243 5.51557Z" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M43.8346 13.6536C44.7536 13.6536 45.4982 12.909 45.4982 11.9899V10.861C45.4982 8.33492 43.4503 6.28796 40.9251 6.28796C38.399 6.28796 36.3521 8.33588 36.3521 10.861V11.9899C36.3521 12.909 37.0967 13.6536 38.0157 13.6536" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M37.7515 15.8184L38.5565 9.21082" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M43.292 9.21082L44.0979 15.8184" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    id: "child-custody",
    title: "Child Custody",
    description:
      "Thoughtful advocacy for parenting arrangements that protect your children and preserve what matters most.",
    icon: (
      <svg width="38" height="42" viewBox="0 0 38 42" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M16.8391 40.9998V36.1241L17.3627 35.6005C17.6085 35.3547 17.7465 35.0212 17.7465 34.674V29.6621C17.7465 29.1733 17.5528 28.7054 17.2074 28.36L13.8284 24.981C13.483 24.6356 13.0142 24.4419 12.5263 24.4419H11.7852L9.8216 22.4783C8.55972 21.2164 6.51385 21.2164 5.25197 22.4783C5.08658 22.6437 5.08658 22.9123 5.25197 23.0777L11.0204 28.8461" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M8.36845 41.0001V37.0363C8.36845 35.6318 7.81107 34.2859 6.81783 33.2927L2.39257 28.8674C1.49619 27.971 0.995462 26.7548 1.00003 25.4884L1.05029 11.1746C1.05303 10.4619 1.63051 9.88623 2.34323 9.88623C3.7842 9.88623 4.95288 11.0549 4.95288 12.4959V22.7791" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M20.6617 40.9998V36.1241L20.1382 35.6005C19.8924 35.3547 19.7544 35.0212 19.7544 34.674V29.6621C19.7544 29.1733 19.9481 28.7054 20.2935 28.36L23.6725 24.981C24.0179 24.6356 24.4867 24.4419 24.9746 24.4419H25.7157L27.6793 22.4783C28.9412 21.2164 30.987 21.2164 32.2489 22.4783C32.4143 22.6437 32.4143 22.9123 32.2489 23.0777L26.4805 28.8461" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M29.1323 41V37.0361C29.1323 35.6317 29.6897 34.2858 30.6829 33.2925L35.1082 28.8673C36.0046 27.9709 36.5053 26.7547 36.5007 25.4883L36.4505 11.1745C36.4477 10.4618 35.8703 9.88611 35.1575 9.88611C33.7166 9.88611 32.5479 11.0548 32.5479 12.4958V22.779" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M18.7504 7.93348C20.6651 7.93348 22.2172 6.38137 22.2172 4.46674C22.2172 2.55211 20.6651 1 18.7504 1C16.8358 1 15.2837 2.55211 15.2837 4.46674C15.2837 6.38137 16.8358 7.93348 18.7504 7.93348Z" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M22.0023 17.6483H22.2289C23.2011 17.6483 23.9897 16.8598 23.9897 15.8875V13.2797C23.9897 11.0319 22.1677 9.21082 19.9208 9.21082H17.5816C15.3338 9.21082 13.5127 11.0328 13.5127 13.2797V15.8875C13.5127 16.8598 14.3013 17.6483 15.2735 17.6483H15.4992" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M15.4985 12.5587V23.5839C15.4985 24.4821 16.2268 25.2095 17.1241 25.2095C18.0223 25.2095 18.7496 24.4812 18.7496 23.5839V18.8846" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M22.0026 12.5587V23.5839C22.0026 24.4821 21.2743 25.2095 20.377 25.2095C19.4788 25.2095 18.7515 24.4812 18.7515 23.5839V18.8846" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    id: "child-support",
    title: "Child Support",
    description:
      "Clear, informed guidance on establishing, modifying, and enforcing child support with care and precision.",
    icon: (
      <svg width="38" height="42" viewBox="0 0 38 42" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M36.351 21.5544C35.234 20.4373 33.423 20.4373 32.3059 21.5544L24.3358 29.5245H23.8709C24.1272 29.5245 24.3358 29.3168 24.3358 29.0596C24.3358 27.1031 22.7496 25.5177 20.7938 25.5177H17.75L17.1762 24.9439C16.7973 24.565 16.2839 24.353 15.7483 24.353H10.5112C9.97569 24.353 9.46228 24.5658 9.0834 24.9439L5.19921 28.828C4.93016 29.0971 4.77861 29.4624 4.77861 29.8438V30.6561L1 34.4347L7.56531 41L10.9088 37.6564C11.8233 36.742 13.0638 36.2278 14.3571 36.2278H21.601C22.9897 36.2278 24.3213 35.6735 25.2996 34.6884L36.3544 23.556C36.9044 23.0018 36.9027 22.1078 36.351 21.5552V21.5544Z" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M14.5688 29.5244H23.8715" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M30.3589 3.06832C27.6012 0.310561 23.1295 0.310561 20.3709 3.06832L19.7315 3.70773C19.4488 3.99041 18.9908 3.99041 18.7089 3.70773L18.0695 3.06832C15.3118 0.310561 10.8401 0.310561 8.0815 3.06832C5.32374 5.82607 5.32374 10.2977 8.0815 13.0563L18.4995 23.4743C18.898 23.8728 19.5433 23.8728 19.9418 23.4743L30.3598 13.0563C33.1176 10.2986 33.1176 5.82692 30.3598 3.06832H30.3589Z" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M19.2198 9.42244C20.3168 9.42244 21.2061 8.53311 21.2061 7.43607C21.2061 6.33903 20.3168 5.44971 19.2198 5.44971C18.1227 5.44971 17.2334 6.33903 17.2334 7.43607C17.2334 8.53311 18.1227 9.42244 19.2198 9.42244Z" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M21.0832 14.989H21.2134C21.7703 14.989 22.2224 14.5369 22.2224 13.9801V12.4859C22.2224 11.1985 21.1785 10.1538 19.8903 10.1538H18.5493C17.262 10.1538 16.2173 11.1977 16.2173 12.4859V13.9801C16.2173 14.5369 16.6694 14.989 17.2262 14.989H17.3556" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M21.0831 12.073V18.3905C21.0831 18.9048 20.6659 19.322 20.1517 19.322C19.6374 19.322 19.2202 18.9048 19.2202 18.3905V15.6975" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M17.3564 12.073V18.3905C17.3564 18.9048 17.7736 19.322 18.2879 19.322C18.8022 19.322 19.2194 18.9048 19.2194 18.3905V15.6975" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    id: "property-division",
    title: "Property Division",
    description:
      "Strategic counsel for dividing assets and debts in a way that safeguards your financial future.",
    icon: (
      <svg width="42" height="42" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M17.6806 39.0105H4.41605C4.11191 39.0105 3.8652 38.7638 3.8652 38.4596V18.5528C3.8652 18.2487 3.6185 18.002 3.31435 18.002H1.55352C1.01774 18.002 0.797404 17.3137 1.23432 17.0029L17.6806 5.30518" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M24.189 5.30425L27.4818 7.64606C27.8462 7.905 28.3519 7.64511 28.3519 7.1969V3.54059C28.3519 3.23645 28.5986 2.98975 28.9027 2.98975H33.5694C33.8735 2.98975 34.1202 3.23645 34.1202 3.54059V12.0839C34.1202 12.2619 34.2069 12.4295 34.3519 12.5321L40.6353 17.002C41.0722 17.3127 40.8528 18.001 40.3161 18.001H38.5553C38.2511 18.001 38.0044 18.2478 38.0044 18.5519V38.4587C38.0044 38.7628 37.7577 39.0095 37.4536 39.0095H24.189" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M18.5622 22.3428H15.1582V39.0104H17.6808" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M24.189 39.0104H26.7116V22.3428H23.3076" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M20.9351 1V1.9887" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M20.9351 3.9895V39.0112" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="4 4"/>
        <path d="M20.9351 40.0112V40.9999" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    id: "spousal-support",
    title: "Spousal Support",
    description:
      "Experienced representation in alimony matters involving lifestyle, earning capacity, and long-term stability.",
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M27.0369 9.3322C27.2289 9.14023 27.1224 8.8153 26.8521 8.79036C26.5719 8.76451 26.2884 8.7513 26.0023 8.7513C23.6132 8.7513 21.5109 9.87153 20.0023 11.321C18.4937 9.87153 16.3914 8.7513 14.0023 8.7513C9.36752 8.7513 5.41895 12.2168 5.41895 16.7176C5.41895 19.8007 6.73375 22.512 8.55531 24.8039C8.89096 25.2262 9.24569 25.6367 9.61535 26.0353C9.8053 26.2401 10.1268 26.2423 10.3243 26.0448L11.3858 24.9834C11.5785 24.7906 11.5808 24.4795 11.3962 24.2789C11.0868 23.9427 10.7912 23.5991 10.5124 23.2483C8.91192 21.2346 7.91895 19.0568 7.91895 16.7176C7.91895 13.7998 10.5369 11.2513 14.0023 11.2513C15.9925 11.2513 17.851 12.4403 19.0113 13.9495C19.2479 14.2572 19.6141 14.4376 20.0023 14.4376C20.3905 14.4376 20.7566 14.2572 20.9932 13.9495C21.9205 12.7436 23.2934 11.742 24.8231 11.3883C24.953 11.3582 25.0736 11.2955 25.1679 11.2012L27.0369 9.3322Z" fill="#C49E78"/>
        <path fillRule="evenodd" clipRule="evenodd" d="M7.50727 32.3952L7.45173 32.4508C6.96357 32.9389 6.96357 33.7304 7.45173 34.2185C7.93988 34.7067 8.73134 34.7067 9.2195 34.2185L13.7482 29.6898C14.1761 30.0096 14.6047 30.3167 15.0298 30.6113C15.8997 31.2139 16.7797 31.7698 17.5852 32.18C18.3414 32.5651 19.211 32.918 20.0023 32.918C20.7935 32.918 21.6631 32.5651 22.4194 32.18C23.2248 31.7698 24.1048 31.2139 24.9747 30.6113C27.2522 29.0335 29.6308 27.0917 31.4492 24.8039C33.2708 22.512 34.5856 19.8007 34.5856 16.7176C34.5856 14.5572 33.6759 12.6354 32.2172 11.2208L35.8862 7.55185C36.3743 7.0637 36.3743 6.27224 35.8862 5.78409C35.4129 5.31084 34.6546 5.29639 34.164 5.74072L7.55283 32.3518C7.53792 32.3668 7.52273 32.3812 7.50727 32.3952ZM30.4485 12.9895L15.5356 27.9024C15.8401 28.1256 16.1466 28.3436 16.4535 28.5562C17.2783 29.1276 18.0552 29.6138 18.7197 29.9523C19.4334 30.3157 19.8467 30.418 20.0023 30.418C20.1578 30.418 20.5712 30.3157 21.2849 29.9523C21.9494 29.6138 22.7263 29.1276 23.551 28.5562C25.7307 27.0462 27.8885 25.266 29.4921 23.2483C31.0926 21.2346 32.0856 19.0568 32.0856 16.7176C32.0856 15.3063 31.4731 13.9814 30.4485 12.9895Z" fill="#C49E78"/>
      </svg>
    ),
  },
  {
    id: "prenuptial-agreements",
    title: "Prenuptial Agreements",
    description:
      "Carefully crafted agreements designed to protect assets, set clear expectations, and support peace of mind.",
    icon: (
      <svg width="34" height="42" viewBox="0 0 34 42" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M32.6309 7.57864V40.3819C32.6309 40.7234 32.3542 41 32.0128 41H1.61811C1.27665 41 1 40.7234 1 40.3819V1.61811C1 1.27665 1.27665 1 1.61811 1H26.0532" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M6.21092 9.82858C7.62075 9.82858 8.76364 8.68569 8.76364 7.27586C8.76364 5.86604 7.62075 4.72314 6.21092 4.72314C4.80109 4.72314 3.6582 5.86604 3.6582 7.27586C3.6582 8.68569 4.80109 9.82858 6.21092 9.82858Z" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M9.30076 9.82858C10.7106 9.82858 11.8535 8.68569 11.8535 7.27586C11.8535 5.86604 10.7106 4.72314 9.30076 4.72314C7.89094 4.72314 6.74805 5.86604 6.74805 7.27586C6.74805 8.68569 7.89094 9.82858 9.30076 9.82858Z" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M4.10352 14.3884H29.5282" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M4.10352 17.8193H10.1743" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M4.10352 21.2505H27.2859" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M4.10352 24.6816H13.9362" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M16.2441 24.6816H23.3703" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M29.5275 24.6816H26.0762" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12.813 17.8193H20.6104" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M29.5277 17.8193H22.5776" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M4.99463 36.5649H13.6975" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M19.9331 36.5649H28.6359" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M32.6309 7.57864H27.3233C26.621 7.57864 26.0522 7.00987 26.0522 6.3076V1L32.6309 7.57864Z" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    id: "estate-planning",
    title: "Estate Planning",
    description:
      "Personalized estate planning services to help you protect your wishes, your assets, and the people you love.",
    icon: (
      <svg width="35" height="42" viewBox="0 0 35 42" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M9.3873 1H32.486C33.2318 1 33.8373 1.60455 33.8373 2.35129V39.6487C33.8373 40.3945 33.2327 41 32.486 41H2.35129C1.60552 41 1 40.3954 1 39.6487V9.38633" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M1.00098 9.38633H7.5369C8.55932 9.38633 9.38828 8.55737 9.38828 7.53495V1L1.00098 9.3873V9.38633Z" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M10.9378 22.9709H5.78027V28.1285H10.9378V22.9709Z" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M10.9378 31.0767H5.78027V36.2342H10.9378V31.0767Z" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M10.9378 31.0767H5.78027V36.2342H10.9378V31.0767Z" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M13.1465 25.5498H29.0573" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M13.1465 33.6553H29.0573" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M6.91016 34.0935L7.56114 34.7445L9.73946 32.5662" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M6.91016 25.9878L7.56114 26.6388L9.73946 24.4604" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M13.1465 28.1284H19.4183" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M13.1465 36.2341H19.4183" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M11.1644 15.1726H5.55518V19.4093H11.1644V15.1726Z" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M8.35915 11.9717L12.2002 15.1724H4.51904L8.35915 11.9717Z" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M18.541 11.845C16.0687 11.845 14.0635 9.84078 14.0635 7.36744C14.0635 4.8941 16.0677 2.88989 18.541 2.88989C21.0144 2.88989 23.0186 4.8941 23.0186 7.36744C23.0186 9.84078 21.0144 11.845 18.541 11.845Z" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M18.541 4.62622V5.5432" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M19.7981 6.46431V6.2873C19.7981 5.8762 19.4654 5.54346 19.0543 5.54346H18.027C17.6159 5.54346 17.2832 5.8762 17.2832 6.2873V6.72451C17.2832 7.1356 17.6159 7.46835 18.027 7.46835H19.0543C19.4654 7.46835 19.7981 7.80109 19.7981 8.21219V8.4482C19.7981 8.8593 19.4654 9.19204 19.0543 9.19204H18.027C17.6159 9.19204 17.2832 8.8593 17.2832 8.4482" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M18.541 9.19189V10.1098" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M13.1465 16.5403H29.0573" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M13.1465 19.1191H19.4183" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    id: "domestic-violence",
    title: "Domestic Violence",
    description:
      "Compassionate, decisive legal support when your safety, stability, and next steps cannot wait.",
    icon: (
      <svg width="53" height="42" viewBox="0 0 53 42" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M24.5742 16.6278H31.8026C32.6962 16.6278 33.4214 17.353 33.4214 18.2466V19.4427C33.4214 20.3364 32.6962 21.0615 31.8026 21.0615H24.5742V16.6267V16.6278Z" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M24.5742 21.0626H31.8026C32.6962 21.0626 33.4214 21.7878 33.4214 22.6814V23.8775C33.4214 24.7712 32.6962 25.4964 31.8026 25.4964H24.5742V21.0615V21.0626Z" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M31.8022 25.4944H23.9914C23.0973 25.4944 22.3726 26.2192 22.3726 27.1132V28.3104C22.3726 29.2045 23.0973 29.9292 23.9914 29.9292H31.8022C32.6963 29.9292 33.421 29.2045 33.421 28.3104V27.1132C33.421 26.2192 32.6963 25.4944 31.8022 25.4944Z" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M31.8022 29.9292H23.9914C23.0973 29.9292 22.3726 30.654 22.3726 31.548V32.7452C22.3726 33.6393 23.0973 34.364 23.9914 34.364H31.8022C32.6963 34.364 33.421 33.6393 33.421 32.7452V31.548C33.421 30.654 32.6963 29.9292 31.8022 29.9292Z" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M23.643 34.41H15.6498C14.7014 34.41 13.7789 34.1557 12.9732 33.6858C12.2287 33.2514 11.3876 33.01 10.5262 33.01H1.95906C1.42911 33.01 1 32.5809 1 32.0509V19.3365C1 18.8065 1.42911 18.3774 1.95906 18.3774H8.70572C10.0156 18.3774 11.2718 17.8571 12.1987 16.9302L14.8076 14.3212C15.2915 13.8374 15.948 13.5649 16.6324 13.5649H21.9931C23.4188 13.5649 24.5752 14.7214 24.5752 16.1471V24.0663C24.5752 24.8569 23.9283 25.4985 23.1388 25.492C22.3685 25.4867 21.6702 25.1713 21.1638 24.6649C20.6532 24.1532 20.3367 23.4473 20.3367 22.6674V18.4761" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M14.3838 25.4975C16.6978 25.4975 18.8669 24.4741 20.3366 22.7458" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M41.98 23.9783V14.3491" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M33.5714 6.21436C32.9374 7.1895 33.049 8.50687 33.9051 9.36294L39.2121 14.6699" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M41.9802 13.8782V13.8675L33.7306 5.61788C33.1534 5.03858 32.8638 4.28228 32.8638 3.52383C32.8638 2.76538 33.1534 2.00908 33.7306 1.42978C34.3024 0.857994 35.2282 0.856921 35.8021 1.42549L47.3247 12.8687C48.3439 13.8825 48.9189 15.261 48.9189 16.6975V26.287L51.0869 28.455C51.2618 28.6299 51.3605 28.8681 51.3605 29.1159V40.0635C51.3605 40.896 50.3532 41.3133 49.7642 40.7243L43.1506 34.1107H42.3095C41.9158 34.1107 41.5382 33.9541 41.2593 33.6762L37.2385 29.6555C36.8459 29.265 36.6271 28.7329 36.6271 28.1793V22.7554C36.6271 22.2019 36.847 21.6708 37.2385 21.2803L37.8339 20.685V17.5353C37.8339 16.5226 38.2437 15.6065 38.9078 14.9424C39.5707 14.2784 40.4869 13.8686 41.4996 13.8686C41.7656 13.8686 41.9802 14.0842 41.9802 14.3502V13.8793V13.8782Z" stroke="#C49E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <section className={styles.section} id="services">
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <p className={styles.label}>Deer Designer Family Practice Areas</p>
          <h2 className={styles.heading}>
            Legal Guidance For Every Step Forward
          </h2>
        </div>

        {/* Grid */}
        <div className={styles.grid}>
          {services.map((service) => (
            <div key={service.id} className={styles.card}>
              <div className={styles.cardInner}>
                <div className={styles.iconWrap}>{service.icon}</div>
                <div>
                  <h3 className={styles.cardTitle}>{service.title}</h3>
                  <p className={styles.cardDesc}>{service.description}</p>
                </div>
                <a href="#" className={styles.learnMore}>
                  Learn More
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="#C49E78" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
