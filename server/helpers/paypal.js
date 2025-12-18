import paypal from "paypal-rest-sdk";

paypal.configure({
  mode: "sandbox", // "sandbox" or "live"
  client_id: "Ab-MnShEuf_9Ig38gitcaN3_78__kphXCqYu80kSc-RfsDC7IkMpwzsfTe-1D2mDnxYp1SCCTxAKjMLv",
  client_secret: "EC86OdJROvmq3lqUOhPwebJD31RNM2GWzony3GnF4dBrHh2y_EwxaVQYkklMJS1dF0XO5SXYU3-R12kR",
});

export default paypal;
 