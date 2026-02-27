import Time "mo:core/Time";
import Int "mo:core/Int";
import List "mo:core/List";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Map "mo:core/Map";
import Principal "mo:core/Principal";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";
import MixinStorage "blob-storage/Mixin";

actor {
  include MixinStorage();

  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  public type UserProfile = {
    name : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can get profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  type ContactForm = {
    name : Text;
    phone : Text;
    email : Text;
    course : Text;
    message : Text;
    timestamp : Time.Time;
  };

  module ContactForm {
    public func compareByTimestamp(contact1 : ContactForm, contact2 : ContactForm) : Order.Order {
      Int.compare(contact2.timestamp, contact1.timestamp); // newest first
    };
  };

  let contacts = List.empty<ContactForm>();

  // Anyone including guests can submit a contact form
  public shared ({ caller }) func submitContactForm(
    name : Text,
    phone : Text,
    email : Text,
    course : Text,
    message : Text,
  ) : async () {
    let contact : ContactForm = {
      name;
      phone;
      email;
      course;
      message;
      timestamp = Time.now();
    };
    contacts.add(contact);
  };

  // Only admins can view all contact form submissions
  public query ({ caller }) func getAllContactForms() : async [ContactForm] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view contact form submissions");
    };
    contacts.toArray().sort(ContactForm.compareByTimestamp);
  };
};
