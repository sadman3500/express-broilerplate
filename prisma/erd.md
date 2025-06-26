```mermaid
erDiagram

        PaymentStatus {
            PENDING PENDING
PAID PAID
FAILED FAILED
CANCELED CANCELED
REFUNDED REFUNDED
VOUCHERCREATED VOUCHERCREATED
        }
    


        PaymentMethod {
            CASH CASH
CARD CARD
MOBILE_WALLET MOBILE_WALLET
BANK_TRANSFER BANK_TRANSFER
OTHER OTHER
        }
    


        OrderStatus {
            PENDING PENDING
COMPLETED COMPLETED
REJECTED REJECTED
CANCELED CANCELED
        }
    


        PurchaseType {
            PERSONAL PERSONAL
CHILD CHILD
GIFT GIFT
OTHER OTHER
        }
    


        PackageType {
            FIXED FIXED
FLEXIBLE FLEXIBLE
        }
    


        TourType {
            FIXED_TOUR FIXED_TOUR
FLEXIBLE_TOUR FLEXIBLE_TOUR
        }
    


        TourSubtype {
            DAYTRIP DAYTRIP
GLOBAL GLOBAL
DOMESTIC DOMESTIC
        }
    


        ProductType {
            MERCHANDISE MERCHANDISE
TRAVEL_GOODS TRAVEL_GOODS
        }
    


        PurchaseStatus {
            INTERESTED INTERESTED
BOOKED BOOKED
PURCHASED PURCHASED
REJECTED REJECTED
CANCELED CANCELED
COMPLETED COMPLETED
        }
    


        FeedbackStatus {
            PENDING PENDING
APPROVED APPROVED
REJECTED REJECTED
        }
    


        PurchaseMedium {
            WEBAPP WEBAPP
FACEBOOK FACEBOOK
INSTAGRAM INSTAGRAM
WHATSAPP WHATSAPP
OTHER OTHER
        }
    


        PartnerType {
            COLLABORATOR COLLABORATOR
VENDOR VENDOR
        }
    


        CollaborationType {
            SPONSORSHIP SPONSORSHIP
DISCOUNT DISCOUNT
JOINT_VENTURE JOINT_VENTURE
IMPLEMENTATION IMPLEMENTATION
        }
    


        VendorType {
            ACCOMODATION ACCOMODATION
TRANSPORT TRANSPORT
LAND_PACKAGE LAND_PACKAGE
AIR_PACKAGE AIR_PACKAGE
MEAL MEAL
        }
    


        Gender {
            MALE MALE
FEMALE FEMALE
        }
    


        MaritalStatus {
            MARRIED MARRIED
UNMARRIED UNMARRIED
SEPARATED SEPARATED
WIDOWED WIDOWED
SINGLE SINGLE
        }
    


        ConsultationStatus {
            PENDING PENDING
COMPLETED COMPLETED
CANCELED CANCELED
        }
    


        ConsultationConversionStatus {
            SUCCESS SUCCESS
FAILURE FAILURE
        }
    


        NotificationType {
            INFO INFO
WARNING WARNING
ERROR ERROR
        }
    


        NotificationPriority {
            LOW LOW
MEDIUM MEDIUM
HIGH HIGH
        }
    


        NotificationStatus {
            UNREAD UNREAD
READ READ
DELETED DELETED
        }
    


        NotificationChannel {
            INAPP INAPP
EMAIL EMAIL
SMS SMS
PUSH PUSH
        }
    


        RefundStatus {
            PENDING PENDING
APPROVED APPROVED
REJECTED REJECTED
        }
    


        CancelledBy {
            USER USER
ADMIN ADMIN
EXTERNAL EXTERNAL
        }
    


        VoucherType {
            REFUND REFUND
REGULAR REGULAR
        }
    


        VoucherStatus {
            PENDING PENDING
APPROVED APPROVED
REJECTED REJECTED
REDEEMED REDEEMED
EXPIRED EXPIRED
CANCELLED CANCELLED
        }
    


        RefundRequestType {
            USER USER
ADMIN ADMIN
EXTERNAL EXTERNAL
OTHER OTHER
        }
    


        TransactionType {
            BOOKING BOOKING
PURCHASE PURCHASE
INSTALLMENT INSTALLMENT
VOUCHER VOUCHER
REFUND REFUND
OTHER OTHER
        }
    


        Professions {
            BUSINESS BUSINESS
ENTREPRENEUR ENTREPRENEUR
HOUSE_MAKER HOUSE_MAKER
JOB_HOLDER JOB_HOLDER
STUDENT STUDENT
OTHER OTHER
        }
    


        OfferingType {
            PRODUCT PRODUCT
SERVICE SERVICE
        }
    


        PromoCodeType {
            PERCENTAGE PERCENTAGE
FIXED_AMOUNT FIXED_AMOUNT
        }
    


        PromoCodeStatus {
            ACTIVE ACTIVE
INACTIVE INACTIVE
EXPIRED EXPIRED
        }
    


        ServiceStatus {
            ACTIVE ACTIVE
EXPIRED EXPIRED
CANCELLED CANCELLED
POSTPONED POSTPONED
ONGOING ONGOING
COMPLETED COMPLETED
        }
    


        EntityType {
            User User
Offering Offering
Post Post
Object Object
Site Site
Organization Organization
        }
    


        UserType {
            EMPLOYEE EMPLOYEE
CUSTOMER CUSTOMER
DEVELOPER DEVELOPER
USER_GUIDE USER_GUIDE
PARTNER_USER PARTNER_USER
DEPENDENT_USER DEPENDENT_USER
        }
    


        UserGuideType {
            TRIP_LEADER TRIP_LEADER
TOUR_GUIDE TOUR_GUIDE
        }
    


        Role {
            SUPER_ADMIN SUPER_ADMIN
ADMIN ADMIN
USER USER
EDITOR EDITOR
VIEWER VIEWER
CUSTOM CUSTOM
        }
    


        PermissionAction {
            READ READ
WRITE WRITE
DELETE DELETE
MANAGE MANAGE
        }
    


        DependentRelationship {
            CHILD CHILD
SPOUSE SPOUSE
PARENT PARENT
FRIEND FRIEND
OTHER OTHER
        }
    


        PostType {
            Feedback Feedback
Reply Reply
Blog Blog
Advertisement Advertisement
        }
    


        ContactType {
            EmailAddress EmailAddress
PhoneNumber PhoneNumber
Location Location
        }
    


        AgeGroup {
            INFANT INFANT
CHILD CHILD
TEEN TEEN
ADULT ADULT
SENIOR SENIOR
        }
    


        InvitationStatus {
            PENDING PENDING
ACCEPTED ACCEPTED
REJECTED REJECTED
EXPIRED EXPIRED
        }
    


        AuthProvider {
            GOOGLE GOOGLE
FACEBOOK FACEBOOK
LOCAL LOCAL
INSTAGRAM INSTAGRAM
TWITTER TWITTER
        }
    


        EmploymentStatus {
            TEMPORARY TEMPORARY
PROBATIOBAL PROBATIOBAL
PERMANENT PERMANENT
CONTRACTUAL CONTRACTUAL
        }
    


        EmployeeType {
            VOLUNTEER VOLUNTEER
INTERN INTERN
EXECUTIVE EXECUTIVE
MANAGER MANAGER
CXO CXO
        }
    


        TaskStatus {
            ToDo ToDo
Ongoing Ongoing
Completed Completed
        }
    


        TaskDifficulty {
            EASY EASY
MEDIUM MEDIUM
HARD HARD
VERY_HARD VERY_HARD
EXTREME_HARD EXTREME_HARD
        }
    


        MetadataType {
            STRING STRING
TAG TAG
INT INT
DATE_TIME DATE_TIME
KEYWORDS KEYWORDS
        }
    


        ServiceType {
            PACKAGE_TOURS PACKAGE_TOURS
EVENTS EVENTS
TRIP_CONSULTATION TRIP_CONSULTATION
OTA OTA
TOUR_GUIDE TOUR_GUIDE
ACCOMODATION ACCOMODATION
ADD_ON_FEATURE ADD_ON_FEATURE
        }
    


        OfferingFeatureType {
            INCLUSIVE INCLUSIVE
ADD_ON ADD_ON
        }
    


        OfferingFeatureSubtype {
            ACCOMMODATION ACCOMMODATION
FLIGHT FLIGHT
BUS BUS
TRAIN TRAIN
AIRPORT_TRANSFER AIRPORT_TRANSFER
VISA_ASSISTANCE VISA_ASSISTANCE
TRAVEL_INSURANCE TRAVEL_INSURANCE
GUIDED_TOUR GUIDED_TOUR
ACTIVITY_PASS ACTIVITY_PASS
MEAL_PLAN MEAL_PLAN
WELLNESS_SESSION WELLNESS_SESSION
PHOTO_PACKAGE PHOTO_PACKAGE
LUXURY_UPGRADE LUXURY_UPGRADE
PRIVATE_TRANSPORT PRIVATE_TRANSPORT
BAGGAGE_HANDLING BAGGAGE_HANDLING
SUPPORT_24X7 SUPPORT_24X7
VOUCHER VOUCHER
FREE_TIME FREE_TIME
SURPRISE_ELEMENT SURPRISE_ELEMENT
CULTURAL_EXPERIENCE CULTURAL_EXPERIENCE
        }
    


        EventType {
            ONE_DAY ONE_DAY
MULTIPLE_DAY MULTIPLE_DAY
        }
    


        QuestionType {
            SHORT_TEXT SHORT_TEXT
LONG_TEXT LONG_TEXT
MULTIPLE_CHOICE MULTIPLE_CHOICE
CHECKBOXES CHECKBOXES
DROPDOWN DROPDOWN
DATE DATE
NUMBER NUMBER
YES_NO YES_NO
SCALE SCALE
FILE_UPLOAD FILE_UPLOAD
        }
    


        CostType {
            VARIABLE_COST VARIABLE_COST
FIXED_COST FIXED_COST
        }
    


        CostSubtype {
            EMPLOYEE_SALARY EMPLOYEE_SALARY
OFFERING_COST OFFERING_COST
EMPLOYEE_ASSIGNMENT EMPLOYEE_ASSIGNMENT
        }
    


        ObligationStatus {
            Pending Pending
Ongoing Ongoing
Completed Completed
        }
    


        ObligationType {
            WW WW
PARTNER PARTNER
        }
    


        ConditionalOperator {
            GT GT
LT LT
EQUALS EQUALS
IN IN
NOT_IN NOT_IN
NOT_EQUALS NOT_EQUALS
        }
    


        AggregatorOperator {
            SUM SUM
COUNT COUNT
AVERAGE AVERAGE
        }
    


        DiscountType {
            VOUCHER_DISCOUNT VOUCHER_DISCOUNT
PURCHASE_DISCOUNT PURCHASE_DISCOUNT
USER_PURCHASE_DISCOUNT USER_PURCHASE_DISCOUNT
DYNAMIC_DISCOUNT DYNAMIC_DISCOUNT
USER_DISCOUNT USER_DISCOUNT
SERVICE_DISCOUNT SERVICE_DISCOUNT
        }
    


        PurchaseDiscountType {
            PURCHASE_COUNT PURCHASE_COUNT
AMOUNT AMOUNT
USER_PURCHASE USER_PURCHASE
        }
    


        PaymentType {
            Installment Installment
Booking Booking
        }
    


        PartnerSubtype {
            VENUE VENUE
TRIP_LEADER TRIP_LEADER
TOUR_GUIDE TOUR_GUIDE
ORGANIZATION ORGANIZATION
        }
    
  "EntityRole" {
    String id "🗝️"
    String name "❓"
    String description 
    Role role "❓"
    Boolean isOwner 
    Int priority 
    }
  

  "EntityPermission" {
    String id "🗝️"
    String field "❓"
    PermissionAction action 
    String modelName 
    }
  

  "Entity" {
    String id "🗝️"
    EntityType entityType 
    String siteId "❓"
    String organizationId "❓"
    DateTime createdAt 
    DateTime updatedAt 
    Boolean isDeleted 
    Boolean isValid 
    String entityId "❓"
    }
  

  "Object" {
    String title 
    String description 
    EntityType entityType 
    }
  

  "Site" {
    String url 
    String title 
    String description 
    EntityType entityType 
    }
  

  "Post" {
    String title 
    String description "❓"
    Json content "❓"
    String slug 
    PostType type 
    EntityType entityType 
    String keywords 
    DateTime timePublished 
    Boolean isPublished 
    String advertisementId "❓"
    }
  

  "Advertisement" {
    Float addRank 
    Json content 
    String site 
    }
  

  "Blog" {
    Json content 
    }
  

  "ContactDetails" {

    }
  

  "Contact" {
    ContactType contactType 
    String label 
    Boolean isPrimary 
    }
  

  "EmailAddress" {
    ContactType contactType 
    String email 
    Boolean isVerified 
    }
  

  "PhoneNumber" {
    ContactType contactType 
    String phone 
    Boolean isVerified 
    }
  

  "Location" {
    ContactType contactType 
    }
  

  "User" {
    String name "❓"
    String email 
    String phone "❓"
    String whatsappNumber "❓"
    String additionalNotes "❓"
    EntityType entityType 
    UserType userType 
    Boolean hasDependent 
    Boolean isDependent 
    AgeGroup ageGroup 
    String phoneOtp "❓"
    Boolean profileCompleted "❓"
    Boolean isAuthenticable 
    Boolean isActiveUser 
    String userProfileId 
    String userGuideServiceId "❓"
    String notificationId 
    }
  

  "AffiliateInvitation" {
    String inviteeEmail 
    String referralCode 
    InvitationStatus status 
    DateTime invitedAt 
    DateTime acceptedAt "❓"
    }
  

  "EntityVersion" {
    String id "🗝️"
    Int version 
    Json changes 
    DateTime createdAt 
    }
  

  "DependentUser" {
    String id "🗝️"
    UserType userType 
    DependentRelationship relationship 
    String dependentEmail 
    String dependentPhone 
    }
  

  "UserAuthDetails" {
    String id "🗝️"
    String password "❓"
    Int attemptedLogin "❓"
    Boolean blocked "❓"
    String passwordResetToken "❓"
    DateTime lastLoggedIn "❓"
    DateTime lastActive "❓"
    }
  

  "UserAuthProvider" {
    AuthProvider provider "🗝️"
    String providerId "🗝️"
    String email 
    String password 
    String phone "❓"
    String id_token "❓"
    String refresh_token "❓"
    Boolean isValid 
    }
  

  "UserProfile" {
    String id "🗝️"
    Gender gender "❓"
    MaritalStatus maritalStatus "❓"
    Professions profession "❓"
    String bio "❓"
    String industry 
    String emergencyContactPhone "❓"
    String relationshipWithEmergencyContact "❓"
    Int age "❓"
    DateTime dob "❓"
    String country "❓"
    String city "❓"
    String address "❓"
    String profilePic "❓"
    String healthRestrictions "❓"
    }
  

  "UserPreferences" {
    String id "🗝️"
    Int travelFrequency 
    }
  

  "UserGuide" {
    UserType userType 
    UserGuideType UserGuideType 
    }
  

  "Organization" {
    String name 
    Boolean isPartner 
    String organizationProjectId "❓"
    }
  

  "EmployeeUser" {
    String position 
    Int tier "❓"
    Float hourlyRate 
    String employeeUserId "❓"
    }
  

  "OrganizationDepartment" {

    }
  

  "EmployeeJobDetails" {
    String id "🗝️"
    String employeeId 
    EmploymentStatus employmentStatus 
    EmployeeType employeeType 
    Int tier 
    Float salary "❓"
    String directSupervisorId "❓"
    String dottedServisorId "❓"
    }
  

  "OrganizationProject" {

    }
  

  "EmployeeUserAssignment" {
    String role 
    }
  

  "TaskAssignment" {
    String userId 
    String userRole 
    }
  

  "TaskDetails" {
    String task 
    TaskStatus taskStatus 
    DateTime startDateTime 
    DateTime estimatedDeadline 
    DateTime endDateTime "❓"
    TaskDifficulty difficulty 
    Int estimatedHours "❓"
    }
  

  "UserGuideService" {
    String id "🗝️"
    UserGuideType userGuideType 
    }
  

  "Customer" {
    String id "🗝️"
    }
  

  "Metadata" {
    String id "🗝️"
    MetadataType metadataType 
    String context "❓"
    String field "❓"
    String value 
    }
  

  "Offering" {
    String title 
    String description 
    OfferingType offeringType 
    ServiceType serviceType "❓"
    ServiceStatus serviceStatus "❓"
    ProductType productType "❓"
    Boolean hasInstallment 
    String productId "❓"
    String addOnOfferingFeatureId "❓"
    String userGuideServiceId "❓"
    String advertisementId 
    }
  

  "AddOnOfferingFeature" {
    OfferingFeatureType type 
    OfferingFeatureSubtype subtype 
    String inclusion 
    Boolean isAddOn 
    }
  

  "Service" {
    OfferingType offeringType 
    ServiceType serviceType 
    ServiceStatus serviceStatus 
    TourType TourType "❓"
    TourSubtype TourSubtype "❓"
    Boolean hasSlotDetails 
    }
  

  "LocationDetails" {
    String address 
    String geocode 
    String placeId "❓"
    String state 
    String city 
    String country 
    Json features 
    String TourPackagePickUpLocationId 
    }
  

  "TourPackageService" {
    ServiceType serviceType 
    TourType tourType 
    TourSubtype tourSubtype 
    DateTime pickUpTime "❓"
    String inclusion 
    String exclusion 
    DateTime startDate 
    DateTime endDate 
    DateTime startTime "❓"
    DateTime endTime "❓"
    }
  

  "Venue" {

    }
  

  "EventService" {
    EventType eventType 
    DateTime date 
    DateTime startTime 
    DateTime endTime 
    ServiceType serviceType 
    }
  

  "TravelConsultationService" {
    ServiceType serviceType 
    String tourPackage 
    String TourPackageServiceId 
    }
  

  "TravelConsultationData" {
    String travelConsultationQuestionId 
    }
  

  "TravelConsultationQuestion" {
    String name 
    String heading "❓"
    String subheading "❓"
    String body "❓"
    String helper "❓"
    String placeholder "❓"
    QuestionType questionType 
    Json options 
    }
  

  "TravelConsultationAnswer" {
    String tripConsultationQuestionId 
    String answer 
    }
  

  "FeatureDetails" {
    OfferingFeatureType offeringFeatureType "❓"
    String inclusion "❓"
    String exclusion "❓"
    String disclaimer "❓"
    }
  

  "PriceDetails" {
    Decimal amount 
    }
  

  "CostDetails" {
    CostType costType 
    CostSubtype costSubtype 
    Decimal amount 
    String vendorName "❓"
    }
  

  "CollaborationDetails" {
    String contractAttachment "❓"
    String title "❓"
    String description 
    String details 
    CollaborationType collaborationType 
    ObligationStatus status 
    Decimal totalAmount "❓"
    Decimal accountsReceivable "❓"
    Decimal amountReceived "❓"
    String relevantDocuments 
    }
  

  "Obligation" {
    ObligationStatus status 
    DateTime estimatedDeadline 
    DateTime completionDate 
    }
  

  "InstallmentDetails" {
    String title 
    String description 
    Decimal amount 
    Decimal interestRate 
    Int installmentMonths 
    }
  

  "SlotDetails" {
    String id "🗝️"
    Int totalSlots 
    Int slotsAvailable 
    Int slotsBooked 
    }
  

  "EMIDetails" {
    String id "🗝️"
    }
  

  "UserPurchase" {
    String userId 
    String offeringId 
    Decimal finalPrice 
    Decimal finalDiscount 
    }
  

  "Purchase" {
    String invoiceId "❓"
    String ownerId 
    Decimal totalAmount 
    Decimal discountAmount 
    Decimal totalCostIncurred 
    Decimal netAmount 
    Decimal totalAmountReceived 
    Decimal totalAmountDue 
    Decimal amountPayable 
    Boolean isCancelled 
    }
  

  "PurchaseInvoice" {
    String zohoId 
    }
  

  "CancellationDetails" {
    String id "🗝️"
    CancelledBy cancelledBy 
    DateTime cancelledDate 
    }
  

  "DiscountApplied" {
    DateTime activatedOn 
    DateTime expiryDate 
    Int usageCount 
    Boolean isStacked 
    Boolean priority 
    }
  

  "Discount" {
    String name "❓"
    String description "❓"
    String coupon "❓"
    Decimal flatRate "❓"
    Decimal percentageRate "❓"
    String code "❓"
    Boolean isActive 
    Int maxUsageCount 
    DateTime activationDate 
    DateTime deactivationDate 
    DiscountType type 
    String voucherDiscountId "❓"
    String purchaseDiscountId 
    }
  

  "DynamicDiscount" {
    String model 
    String field 
    ConditionalOperator conditionalOperator 
    AggregatorOperator aggregator "❓"
    String value 
    DiscountType discountType 
    }
  

  "VoucherDiscount" {
    ServiceType serviceType 
    }
  

  "PurchaseDiscount" {
    PurchaseDiscountType type 
    Int purchaseCount "❓"
    Decimal minAmount "❓"
    Int minUserPurchasesCount "❓"
    }
  

  "OfferingWishlist" {
    OfferingType offeringType "❓"
    }
  

  "PhoneOtp" {
    String id "🗝️"
    String phone 
    String email "❓"
    String token 
    DateTime expires 
    }
  

  "Session" {
    String sid "🗝️"
    Json sess 
    DateTime expire 
    }
  

  "Payment" {
    Float amountPaid "❓"
    Boolean isBookingPayment 
    Boolean isInstallmentPayment 
    PaymentStatus paymentStatus 
    PaymentMethod paymentMethod "❓"
    String transactionId "❓"
    DateTime dueDate "❓"
    Float originalAmount "❓"
    Float discountAmount "❓"
    }
  

  "Media" {
    String mediaUrl 
    String type 
    }
  

  "Transaction" {
    String id "🗝️"
    TransactionType transactionType 
    Float total_amount "❓"
    String currency "❓"
    String tran_id 
    Float store_amount "❓"
    String bank_tran_id "❓"
    String card_type "❓"
    String card_issuer "❓"
    String card_brand "❓"
    String card_no "❓"
    String card_issuer_country "❓"
    String currency_type "❓"
    Float currency_amount "❓"
    String risk_level "❓"
    String risk_title "❓"
    String status "❓"
    DateTime tran_date "❓"
    String val_id "❓"
    String cus_name "❓"
    String cus_email "❓"
    String cus_add1 "❓"
    String cus_add2 "❓"
    String cus_city "❓"
    String cus_state "❓"
    String cus_postcode "❓"
    String cus_country "❓"
    String cus_phone "❓"
    String product_name "❓"
    String product_category "❓"
    String product_profile "❓"
    Float product_amount "❓"
    Float vat "❓"
    Float discount_amount "❓"
    Float convenience_fee "❓"
    String userID "❓"
    String packageID "❓"
    String eventID "❓"
    }
  

  "Installment" {
    Int installmentCount "❓"
    DateTime dueDate 
    PaymentStatus status 
    String transactionId "❓"
    Decimal amountPaid 
    Int amountDue 
    String paymentId 
    }
  

  "Voucher" {
    String id "🗝️"
    String code 
    Int amount "❓"
    Boolean validity "❓"
    DateTime expiryDate "❓"
    VoucherType voucherType "❓"
    VoucherStatus voucherStatus "❓"
    ServiceType serviceType 
    TourType tourType 
    TourSubtype tourSubtype 
    OfferingType offeringType 
    }
  

  "RefundRequest" {
    String id "🗝️"
    Int amount 
    RefundStatus status 
    String reason "❓"
    String notes "❓"
    Int workingDays "❓"
    RefundRequestType refundRequestType "❓"
    Boolean deleted "❓"
    DateTime createdAt 
    DateTime updatedAt 
    }
  

  "RefundPolicy" {
    String id "🗝️"
    String name "❓"
    String description "❓"
    String packageId "❓"
    DateTime createdAt 
    DateTime updatedAt 
    Boolean deleted "❓"
    }
  

  "GracePeriod" {
    String id "🗝️"
    Int startDays "❓"
    Int endDays "❓"
    Float percentage "❓"
    DateTime createdAt 
    DateTime updatedAt 
    }
  

  "Order" {
    Int totalAmount 
    OrderStatus status 
    Boolean deleted "❓"
    DateTime createdAt 
    DateTime updatedAt 
    }
  

  "SslCommerzSession" {
    Int id "🗝️"
    String sessionKey "❓"
    DateTime createdAt 
    DateTime updatedAt 
    }
  

  "Itinerary" {
    String id "🗝️"
    String title "❓"
    String description "❓"
    String activities "❓"
    String location "❓"
    String media 
    }
  

  "Partner" {
    String id "🗝️"
    String name 
    PartnerType partnerType 
    PartnerSubtype partnerSubtype 
    String description "❓"
    String poc "❓"
    String venueId "❓"
    String organizationId "❓"
    }
  

  "ProductOrder" {
    String id "🗝️"
    Int quantity 
    Int price 
    String notes "❓"
    Boolean deleted "❓"
    DateTime createdAt 
    DateTime updatedAt 
    }
  

  "Product" {
    OfferingType offeringType 
    ProductType type 
    String title 
    String description 
    Int earlyPrice "❓"
    Int regularPrice 
    String inventoryId "❓"
    String offeringId 
    String sku 
    String notes "❓"
    Boolean deleted "❓"
    String productMedia 
    DateTime createdAt 
    DateTime updatedAt 
    }
  

  "Inventory" {
    String id "🗝️"
    Int quantityInStock 
    Int reorderLevel "❓"
    Int cost 
    Boolean deleted "❓"
    DateTime createdAt 
    DateTime updatedAt 
    }
  

  "TravelAgencyService" {
    String id "🗝️"
    String name 
    String description 
    Boolean deleted "❓"
    DateTime createdAt 
    DateTime updatedAt 
    }
  

  "Feedback" {
    String comment 
    FeedbackStatus feedbackStatus 
    Int ratingScore 
    String authorId 
    String feedbackMedia 
    }
  

  "Reply" {
    String replyText 
    }
  

  "Consultation" {
    String clientName 
    String clientEmail "❓"
    String clientPhone "❓"
    String description "❓"
    Int amount "❓"
    String documentLink "❓"
    ConsultationStatus consultationStatus 
    ConsultationConversionStatus conversionStatus 
    DateTime scheduledDate 
    String scheduledTime "❓"
    DateTime createdAt 
    DateTime updatedAt 
    }
  

  "AuditLog" {
    String action "❓"
    String endpoint "❓"
    String model "❓"
    String query "❓"
    String args "❓"
    DateTime timestamp 
    Json changes "❓"
    }
  

  "Notification" {
    String title "❓"
    String message "❓"
    NotificationChannel channel 
    NotificationType type "❓"
    NotificationPriority priority "❓"
    Boolean read 
    }
  

  "UserSetting" {
    NotificationChannel notificationChannels 
    String field 
    String value 
    DateTime createdAt 
    DateTime updatedAt 
    }
  

  "SiteSettings" {
    String siteName 
    String siteDescription "❓"
    Boolean notification "❓"
    NotificationChannel enabledNotificationChannels 
    Boolean childDiscount "❓"
    Int childDiscountPercentage "❓"
    }
  

  "IPBlacklist" {
    String id "🗝️"
    String IP 
    String MACAdress 
    }
  

  "TokenBlacklist" {
    String token 
    DateTime expiresAt "❓"
    }
  

  "PromoCode" {
    String code 
    String description "❓"
    PromoCodeType type 
    Float value 
    PromoCodeStatus status 
    DateTime startDate 
    DateTime endDate 
    Int maxUses "❓"
    Int currentUses 
    Float minPurchaseAmount "❓"
    String discountId 
    OfferingType applicableTo 
    String notes "❓"
    }
  

  "PasswordResetToken" {
    String id "🗝️"
    String token 
    DateTime expiresAt 
    DateTime createdAt 
    DateTime updatedAt 
    }
  

  "newsletter_subscribers" {
    String id "🗝️"
    String email 
    DateTime createdAt 
    DateTime updatedAt 
    Boolean isActive 
    }
  
    "EntityRole" o|--|o "Role" : "enum:role"
    "EntityRole" o{--}o "EntityPermission" : "EntityPermissions"
    "EntityRole" o|--|| "Entity" : "Entity"
    "EntityRole" o|--|| "User" : "User"
    "EntityPermission" o{--}o "EntityRole" : "role"
    "EntityPermission" o|--}o "PermissionAction" : "enum:action"
    "EntityPermission" o|--|| "Entity" : "Entity"
    "Entity" o|--|| "EntityType" : "enum:entityType"
    "Entity" o{--}o "User" : "Owner"
    "Entity" o|--|o "Entity" : "Container"
    "Entity" o{--}o "Entity" : "Children"
    "Entity" o{--}o "User" : "User"
    "Entity" o{--}o "Object" : "Object"
    "Entity" o{--}o "Offering" : "Offering"
    "Entity" o{--}o "Post" : "Post"
    "Entity" o{--}o "Site" : "Site"
    "Entity" o{--}o "Organization" : "Organization"
    "Entity" o{--}o "EntityVersion" : "versions"
    "Entity" o{--}o "EntityRole" : "roles"
    "Entity" o{--}o "EntityPermission" : "permissions"
    "Entity" o{--}o "Metadata" : "Metadata"
    "Entity" o{--}o "Feedback" : "Feedback"
    "Entity" o{--}o "Notification" : "Notification"
    "Object" o|--|| "EntityType" : "enum:entityType"
    "Object" o|--|| "Entity" : "Entity"
    "Object" o{--}o "ContactDetails" : "ContactDetails"
    "Object" o{--}o "Contact" : "Contact"
    "Object" o{--}o "OrganizationDepartment" : "OrganizationDepartment"
    "Object" o{--}o "OrganizationProject" : "OrganizationProject"
    "Object" o{--}o "TaskDetails" : "TaskDetails"
    "Object" o{--}o "LocationDetails" : "LocationDetails"
    "Object" o{--}o "Venue" : "Venue"
    "Object" o{--}o "TravelConsultationData" : "TravelConsultationData"
    "Object" o{--}o "TravelConsultationQuestion" : "TravelConsultationQuestion"
    "Object" o{--}o "TravelConsultationAnswer" : "TravelConsultationAnswer"
    "Object" o{--}o "FeatureDetails" : "FeatureDetails"
    "Object" o{--}o "PriceDetails" : "PriceDetails"
    "Object" o{--}o "CostDetails" : "CostDetails"
    "Object" o{--}o "CollaborationDetails" : "CollaborationDetails"
    "Object" o{--}o "Obligation" : "Obligation"
    "Object" o{--}o "InstallmentDetails" : "InstallmentDetails"
    "Object" o{--}o "UserPurchase" : "UserPurchase"
    "Object" o{--}o "Purchase" : "Purchase"
    "Object" o{--}o "PurchaseInvoice" : "PurchaseInvoice"
    "Object" o{--}o "DiscountApplied" : "DiscountApplied"
    "Object" o{--}o "Discount" : "Discount"
    "Object" o{--}o "OfferingWishlist" : "OfferingWishlist"
    "Object" o{--}o "Payment" : "Payment"
    "Object" o{--}o "Media" : "Media"
    "Object" o{--}o "Installment" : "Installment"
    "Object" o|--|o "Feedback" : "Feedback"
    "Object" o{--}o "Notification" : "Notification"
    "Object" o{--}o "SiteSettings" : "SiteSettings"
    "Object" o{--}o "AffiliateInvitation" : "AffiliateInvitation"
    "Object" o{--}o "Order" : "Order"
    "Object" o{--}o "AuditLog" : "AuditLog"
    "Object" o{--}o "UserSetting" : "UserSetting"
    "Object" o{--}o "Consultation" : "Consultation"
    "Object" o{--}o "EmployeeUserAssignment" : "EmployeeUserAssignment"
    "Object" o{--}o "TaskAssignment" : "TaskAssignment"
    "Object" o{--}o "TokenBlacklist" : "TokenBlacklist"
    "Object" o{--}o "PromoCode" : "PromoCode"
    "Site" o|--|| "EntityType" : "enum:entityType"
    "Site" o|--|| "Entity" : "Entity"
    "Site" o{--}o "Organization" : "Organization"
    "Site" o{--}o "SiteSettings" : "SiteSettings"
    "Site" o{--}o "Advertisement" : "Advertisement"
    "Post" o|--|| "PostType" : "enum:type"
    "Post" o|--|| "EntityType" : "enum:entityType"
    "Post" o|--|o "Entity" : "Entity"
    "Post" o{--}o "Feedback" : "Feedback"
    "Post" o{--}o "Advertisement" : "Advertisement"
    "Post" o{--}o "Reply" : "Reply"
    "Post" o{--}o "Blog" : "Blog"
    "Post" o{--}o "Offering" : "Offering"
    "Advertisement" o|--|| "Organization" : "organization"
    "Advertisement" o|--|| "Site" : "Site"
    "Advertisement" o|--|| "EmployeeUser" : "OwnerId"
    "Advertisement" o|--|| "Post" : "Post"
    "Advertisement" o{--}o "User" : "User"
    "Advertisement" o|--|o "Offering" : "Offering"
    "Blog" o|--|| "Post" : "Post"
    "ContactDetails" o{--}o "EmailAddress" : "EmailAddresses"
    "ContactDetails" o{--}o "PhoneNumber" : "PhoneNumbers"
    "ContactDetails" o{--}o "Location" : "Address"
    "ContactDetails" o{--}o "User" : "User"
    "ContactDetails" o{--}o "Partner" : "Partner"
    "ContactDetails" o{--}o "Organization" : "Organization"
    "ContactDetails" o|--|| "Object" : "Object"
    "ContactDetails" o{--}o "Contact" : "Contact"
    "Contact" o|--|| "ContactType" : "enum:contactType"
    "Contact" o{--}o "EmailAddress" : "EmailAddress"
    "Contact" o{--}o "PhoneNumber" : "PhoneNumber"
    "Contact" o{--}o "Location" : "Address"
    "Contact" o|--|| "ContactDetails" : "ContactDetails"
    "Contact" o|--|| "User" : "User"
    "Contact" o|--|| "Partner" : "Partner"
    "Contact" o|--|| "Organization" : "Organization"
    "Contact" o|--|| "Object" : "Object"
    "EmailAddress" o|--|| "ContactType" : "enum:contactType"
    "EmailAddress" o|--|| "Contact" : "Contact"
    "EmailAddress" o|--|o "ContactDetails" : "ContactDetails"
    "PhoneNumber" o|--|| "ContactType" : "enum:contactType"
    "PhoneNumber" o|--|| "Contact" : "Contact"
    "PhoneNumber" o|--|o "ContactDetails" : "ContactDetails"
    "Location" o|--|| "ContactType" : "enum:contactType"
    "Location" o|--|| "LocationDetails" : "Location"
    "Location" o|--|| "Contact" : "Contact"
    "Location" o|--|o "ContactDetails" : "ContactDetails"
    "User" o|--|| "EntityType" : "enum:entityType"
    "User" o|--|| "UserType" : "enum:userType"
    "User" o{--}o "DependentUser" : "dependentChildren"
    "User" o{--}o "DependentUser" : "dependentParent"
    "User" o|--|| "ContactDetails" : "ContactDetails"
    "User" o|--|| "AgeGroup" : "enum:ageGroup"
    "User" o{--}o "PhoneOtp" : "phoneOtpToken"
    "User" o{--}o "PasswordResetToken" : "passwordResetTokens"
    "User" o|--|| "Advertisement" : "advertisement"
    "User" o|--|| "UserAuthDetails" : "UserAuthDetails"
    "User" o|--|| "Entity" : "Entity"
    "User" o{--}o "UserProfile" : "UserProfile"
    "User" o{--}o "UserGuide" : "UserGuide"
    "User" o{--}o "EmployeeUser" : "Employee"
    "User" o{--}o "EntityRole" : "EntityRole"
    "User" o{--}o "Purchase" : "Purchases"
    "User" o{--}o "Purchase" : "POC"
    "User" o{--}o "Notification" : "Notifications"
    "User" o{--}o "UserPreferences" : "UserPreferences"
    "User" o{--}o "EmployeeUserAssignment" : "EmployeeUserAssignment"
    "User" o{--}o "DiscountApplied" : "DiscountApplied"
    "User" o{--}o "OfferingWishlist" : "OfferingWishlist"
    "User" o{--}o "Payment" : "Payment"
    "User" o{--}o "Voucher" : "Voucher"
    "User" o{--}o "RefundRequest" : "RefundRequest"
    "User" o{--}o "Order" : "Order"
    "User" o{--}o "Product" : "Product"
    "User" o{--}o "TravelAgencyService" : "TravelAgencyService"
    "User" o{--}o "Reply" : "Reply"
    "User" o{--}o "AuditLog" : "AuditLog"
    "User" o{--}o "UserSetting" : "UserSetting"
    "User" o{--}o "AffiliateInvitation" : "InviteeAffiliateInvitation"
    "User" o{--}o "AffiliateInvitation" : "InviterAffiliateInvitation"
    "User" o{--}o "EntityVersion" : "EntityVersion"
    "User" o{--}o "UserGuideService" : "UserGuideService"
    "User" o{--}o "Contact" : "Contact"
    "User" o|--|o "Entity" : "EntityOwner"
    "User" o{--}o "AffiliateInvitation" : "AffiliateInvitation"
    "AffiliateInvitation" o|--|| "InvitationStatus" : "enum:status"
    "AffiliateInvitation" o|--|| "User" : "Inviter"
    "AffiliateInvitation" o|--|o "User" : "Invitee"
    "AffiliateInvitation" o|--|| "Object" : "Object"
    "AffiliateInvitation" o|--|o "User" : "User"
    "EntityVersion" o|--|| "Entity" : "Entity"
    "EntityVersion" o|--|o "User" : "UpdatedBy"
    "DependentUser" o|--|| "UserType" : "enum:userType"
    "DependentUser" o|--|| "DependentRelationship" : "enum:relationship"
    "DependentUser" o|--|| "User" : "ParentUser"
    "DependentUser" o|--|| "User" : "ChildUser"
    "UserAuthDetails" o{--}o "User" : "User"
    "UserAuthDetails" o{--}o "UserAuthProvider" : "userAuthProvider"
    "UserAuthProvider" o|--|| "AuthProvider" : "enum:provider"
    "UserAuthProvider" o|--|| "UserAuthDetails" : "UserAuth"
    "UserProfile" o|--|o "Gender" : "enum:gender"
    "UserProfile" o|--|o "MaritalStatus" : "enum:maritalStatus"
    "UserProfile" o|--|o "Professions" : "enum:profession"
    "UserProfile" o|--|| "User" : "User"
    "UserPreferences" o|--|| "User" : "user"
    "UserPreferences" o{--}o "Metadata" : "preferredStyles"
    "UserPreferences" o{--}o "Metadata" : "preferredRegions"
    "UserPreferences" o{--}o "Metadata" : "retreatTypes"
    "UserPreferences" o{--}o "Metadata" : "dietaryPreferences"
    "UserGuide" o|--|| "UserType" : "enum:userType"
    "UserGuide" o|--|| "UserGuideType" : "enum:UserGuideType"
    "UserGuide" o|--|| "User" : "User"
    "UserGuide" o{--}o "UserGuideService" : "UserGuideService"
    "UserGuide" o|--|| "Partner" : "Partner"
    "Organization" o{--}o "OrganizationDepartment" : "Departments"
    "Organization" o{--}o "EmployeeUser" : "Employees"
    "Organization" o|--|o "Site" : "Site"
    "Organization" o|--|o "Partner" : "Partner"
    "Organization" o|--|| "Entity" : "Entity"
    "Organization" o|--|| "ContactDetails" : "ContactDetails"
    "Organization" o{--}o "Contact" : "Contact"
    "Organization" o{--}o "Obligation" : "Obligations"
    "Organization" o{--}o "CollaborationDetails" : "CollaborationDetails"
    "Organization" o{--}o "Advertisement" : "Advertisement"
    "Organization" o{--}o "OrganizationProject" : "OrganizationProject"
    "EmployeeUser" o|--|| "OrganizationDepartment" : "Department"
    "EmployeeUser" o|--|| "Organization" : "Organization"
    "EmployeeUser" o|--|| "User" : "User"
    "EmployeeUser" o|--|o "EmployeeJobDetails" : "EmployeeJobDetails"
    "EmployeeUser" o{--}o "CostDetails" : "CostDetails"
    "EmployeeUser" o{--}o "EmployeeUserAssignment" : "EmployeeUserAssignment"
    "EmployeeUser" o{--}o "Advertisement" : "Advertisement"
    "EmployeeUser" o|--|o "OrganizationDepartment" : "OrganizationDepartment"
    "EmployeeUser" o|--|o "EmployeeUser" : "EmployeeDirectSupervisor"
    "EmployeeUser" o{--}o "EmployeeUser" : "EmployeeDirectSubordinates"
    "EmployeeUser" o|--|o "EmployeeUser" : "EmployeeDottedSupervisor"
    "EmployeeUser" o{--}o "EmployeeUser" : "EmployeeDottedSubordinates"
    "OrganizationDepartment" o|--|o "OrganizationDepartment" : "parentDepartment"
    "OrganizationDepartment" o{--}o "OrganizationDepartment" : "childDepartments"
    "OrganizationDepartment" o|--|| "Object" : "Object"
    "OrganizationDepartment" o|--|o "Organization" : "Organization"
    "OrganizationDepartment" o{--}o "EmployeeUser" : "EmployedUser"
    "OrganizationDepartment" o{--}o "EmployeeUser" : "EmployeeUser"
    "EmployeeJobDetails" o|--|| "EmploymentStatus" : "enum:employmentStatus"
    "EmployeeJobDetails" o|--|| "EmployeeType" : "enum:employeeType"
    "EmployeeJobDetails" o{--}o "EmployeeUser" : "EmployeeUser"
    "OrganizationProject" o|--|o "Organization" : "Organization"
    "OrganizationProject" o{--}o "TaskDetails" : "TaskDetails"
    "OrganizationProject" o|--|| "Object" : "Object"
    "OrganizationProject" o{--}o "Offering" : "Offering"
    "EmployeeUserAssignment" o|--|| "EmployeeUser" : "EmployeeUser"
    "EmployeeUserAssignment" o|--|| "Object" : "Object"
    "EmployeeUserAssignment" o{--}o "TaskAssignment" : "TaskAssignment"
    "EmployeeUserAssignment" o{--}o "CostDetails" : "CostDetails"
    "EmployeeUserAssignment" o|--|o "User" : "User"
    "TaskAssignment" o|--|| "TaskDetails" : "TaskDetails"
    "TaskAssignment" o|--|o "EmployeeUserAssignment" : "EmployeeUserAssignment"
    "TaskAssignment" o|--|| "Object" : "Object"
    "TaskDetails" o{--}o "TaskAssignment" : "AssignmentDetails"
    "TaskDetails" o|--|| "TaskStatus" : "enum:taskStatus"
    "TaskDetails" o|--|o "Offering" : "Offering"
    "TaskDetails" o|--|| "OrganizationProject" : "OrganizationProject"
    "TaskDetails" o|--|| "TaskDifficulty" : "enum:difficulty"
    "TaskDetails" o|--|| "Object" : "Object"
    "TaskDetails" o|--|o "Obligation" : "Obligation"
    "UserGuideService" o|--|| "UserGuide" : "UserGuide"
    "UserGuideService" o|--|| "User" : "User"
    "UserGuideService" o|--|| "UserGuideType" : "enum:userGuideType"
    "UserGuideService" o|--|| "Offering" : "Offering"
    "UserGuideService" o|--|| "Service" : "Service"
    "UserGuideService" o{--}o "TourPackageService" : "TourPackageService"
    "Customer" o{--}o "Purchase" : "Purchase"
    "Metadata" o|--|| "MetadataType" : "enum:metadataType"
    "Metadata" o|--|| "Entity" : "Entity"
    "Metadata" o|--|o "UserPreferences" : "preferredStyles"
    "Metadata" o|--|o "UserPreferences" : "PreferredRegions"
    "Metadata" o|--|o "UserPreferences" : "RetreatTypes"
    "Metadata" o|--|o "UserPreferences" : "DietaryPreferences"
    "Offering" o|--|| "OfferingType" : "enum:offeringType"
    "Offering" o|--|o "ServiceType" : "enum:serviceType"
    "Offering" o|--|o "ServiceStatus" : "enum:serviceStatus"
    "Offering" o|--|o "ProductType" : "enum:productType"
    "Offering" o{--}o "Service" : "Service"
    "Offering" o{--}o "Product" : "Product"
    "Offering" o{--}o "TourPackageService" : "TourPackageService"
    "Offering" o{--}o "EventService" : "EventService"
    "Offering" o{--}o "TravelConsultationService" : "TripConsultation"
    "Offering" o{--}o "AddOnOfferingFeature" : "PackageFeature"
    "Offering" o{--}o "UserGuideService" : "UserGuide"
    "Offering" o{--}o "PriceDetails" : "PriceDetails"
    "Offering" o{--}o "CostDetails" : "CostDetails"
    "Offering" o{--}o "InstallmentDetails" : "InstallmentDetails"
    "Offering" o{--}o "EMIDetails" : "EMIDetails"
    "Offering" o{--}o "Purchase" : "Purchases"
    "Offering" o{--}o "OfferingWishlist" : "Wishlist"
    "Offering" o{--}o "CollaborationDetails" : "CollaborationDetails"
    "Offering" o{--}o "FeatureDetails" : "FeatureDetails"
    "Offering" o|--|| "Entity" : "Entity"
    "Offering" o|--|| "Post" : "Post"
    "Offering" o{--}o "TaskDetails" : "TaskDetails"
    "Offering" o|--|| "OrganizationProject" : "OrganizationProject"
    "Offering" o|--|o "Discount" : "Discount"
    "Offering" o{--}o "Payment" : "Payment"
    "Offering" o|--|o "Feedback" : "Feedback"
    "Offering" o{--}o "Advertisement" : "Advertisement"
    "AddOnOfferingFeature" o|--|| "OfferingFeatureType" : "enum:type"
    "AddOnOfferingFeature" o|--|| "OfferingFeatureSubtype" : "enum:subtype"
    "AddOnOfferingFeature" o|--|| "Service" : "Service"
    "AddOnOfferingFeature" o|--|| "Offering" : "Offering"
    "AddOnOfferingFeature" o|--|| "UserPurchase" : "UserPurchase"
    "AddOnOfferingFeature" o{--}o "Purchase" : "Purchase"
    "Service" o|--|| "Offering" : "Offering"
    "Service" o|--|| "OfferingType" : "enum:offeringType"
    "Service" o|--|| "ServiceType" : "enum:serviceType"
    "Service" o|--|| "ServiceStatus" : "enum:serviceStatus"
    "Service" o|--|o "TourType" : "enum:TourType"
    "Service" o|--|o "TourSubtype" : "enum:TourSubtype"
    "Service" o{--}o "SlotDetails" : "SlotDetails"
    "Service" o{--}o "TourPackageService" : "TourPackage"
    "Service" o{--}o "TravelConsultationService" : "TravelConsultation"
    "Service" o{--}o "UserGuideService" : "UserGuide"
    "Service" o{--}o "EventService" : "EventService"
    "Service" o{--}o "AddOnOfferingFeature" : "AddOnOfferingService"
    "Service" o{--}o "LocationDetails" : "Location"
    "Service" o{--}o "Itinerary" : "Itinerary"
    "Service" o{--}o "VoucherDiscount" : "VoucherDiscount"
    "Service" o{--}o "Voucher" : "Voucher"
    "Service" o{--}o "FeatureDetails" : "FeatureDetails"
    "LocationDetails" o{--}o "Media" : "media"
    "LocationDetails" o|--|| "Venue" : "Venue"
    "LocationDetails" o|--|o "Service" : "Service"
    "LocationDetails" o|--|| "Object" : "Object"
    "LocationDetails" o{--}o "Location" : "Location"
    "LocationDetails" o{--}o "TourPackageService" : "TourPackagePickUpLocation"
    "LocationDetails" o{--}o "TourPackageService" : "TourPackageService"
    "TourPackageService" o|--|| "ServiceType" : "enum:serviceType"
    "TourPackageService" o|--|| "TourType" : "enum:tourType"
    "TourPackageService" o|--|| "TourSubtype" : "enum:tourSubtype"
    "TourPackageService" o|--|o "LocationDetails" : "PickUpLocation"
    "TourPackageService" o|--|o "TravelConsultationService" : "TravelConsultation"
    "TourPackageService" o|--|| "Service" : "Service"
    "TourPackageService" o|--|| "Offering" : "Offering"
    "TourPackageService" o|--|o "UserGuideService" : "UserGuideService"
    "TourPackageService" o|--|o "RefundPolicy" : "RefundPolicy"
    "TourPackageService" o{--}o "Itinerary" : "Itinerary"
    "TourPackageService" o|--|o "LocationDetails" : "LocationDetails"
    "Venue" o{--}o "LocationDetails" : "Location"
    "Venue" o|--|| "Partner" : "Partner"
    "Venue" o|--|| "Object" : "Object"
    "Venue" o{--}o "EventService" : "EventService"
    "EventService" o|--|| "EventType" : "enum:eventType"
    "EventService" o|--|| "Venue" : "venue"
    "EventService" o|--|| "ServiceType" : "enum:serviceType"
    "EventService" o|--|| "Service" : "Service"
    "EventService" o|--|| "Offering" : "Offering"
    "TravelConsultationService" o|--|| "ServiceType" : "enum:serviceType"
    "TravelConsultationService" o|--|| "Service" : "Service"
    "TravelConsultationService" o|--|| "Offering" : "Offering"
    "TravelConsultationService" o{--}o "TravelConsultationData" : "TripConsultationData"
    "TravelConsultationService" o{--}o "TourPackageService" : "TourPackageService"
    "TravelConsultationData" o|--|| "TravelConsultationService" : "travelConsultation"
    "TravelConsultationData" o|--|| "TravelConsultationQuestion" : "question"
    "TravelConsultationData" o|--|| "TravelConsultationAnswer" : "answer"
    "TravelConsultationData" o|--|| "Object" : "Object"
    "TravelConsultationQuestion" o|--|| "QuestionType" : "enum:questionType"
    "TravelConsultationQuestion" o{--}o "TravelConsultationData" : "TripConsultationData"
    "TravelConsultationQuestion" o|--|| "Object" : "Object"
    "TravelConsultationQuestion" o{--}o "TravelConsultationAnswer" : "TravelConsultationAnswer"
    "TravelConsultationAnswer" o|--|| "TravelConsultationQuestion" : "TripConsultationQuestion"
    "TravelConsultationAnswer" o|--|| "Object" : "Object"
    "TravelConsultationAnswer" o{--}o "TravelConsultationData" : "TravelConsultationData"
    "FeatureDetails" o|--|o "OfferingFeatureType" : "enum:offeringFeatureType"
    "FeatureDetails" o|--|o "Offering" : "Offering"
    "FeatureDetails" o|--|| "Object" : "Object"
    "FeatureDetails" o|--|o "Service" : "Service"
    "PriceDetails" o|--|| "Offering" : "Offering"
    "PriceDetails" o|--|| "Object" : "Object"
    "PriceDetails" o{--}o "UserPurchase" : "UserPurchase"
    "CostDetails" o|--|| "CostType" : "enum:costType"
    "CostDetails" o|--|| "CostSubtype" : "enum:costSubtype"
    "CostDetails" o|--|| "Offering" : "Offering"
    "CostDetails" o|--|o "Partner" : "Vendor"
    "CostDetails" o|--|o "EmployeeUserAssignment" : "EmployeeUserAssignment"
    "CostDetails" o|--|| "Object" : "Object"
    "CostDetails" o|--|o "EmployeeUser" : "EmployeeUser"
    "CollaborationDetails" o|--|| "CollaborationType" : "enum:collaborationType"
    "CollaborationDetails" o|--|o "Partner" : "Partner"
    "CollaborationDetails" o|--|o "Organization" : "Organization"
    "CollaborationDetails" o{--}o "Obligation" : "partnerObligations"
    "CollaborationDetails" o{--}o "Obligation" : "wwObligations"
    "CollaborationDetails" o{--}o "Media" : "referenceDocuments"
    "CollaborationDetails" o|--|| "ObligationStatus" : "enum:status"
    "CollaborationDetails" o|--|| "Offering" : "Offering"
    "CollaborationDetails" o|--|| "Object" : "Object"
    "Obligation" o|--|| "ObligationStatus" : "enum:status"
    "Obligation" o{--}o "TaskDetails" : "TaskDetails"
    "Obligation" o|--|| "Organization" : "Organization"
    "Obligation" o|--|o "Partner" : "Partner"
    "Obligation" o|--|| "Object" : "Object"
    "Obligation" o|--|o "CollaborationDetails" : "WWCollaborationDetails"
    "Obligation" o|--|o "CollaborationDetails" : "PartnerCollaborationDetails"
    "InstallmentDetails" o|--|| "Offering" : "Offering"
    "InstallmentDetails" o|--|| "Object" : "Object"
    "InstallmentDetails" o{--}o "Installment" : "Installment"
    "SlotDetails" o|--|| "Service" : "Service"
    "EMIDetails" o|--|| "Offering" : "Offerring"
    "UserPurchase" o{--}o "AddOnOfferingFeature" : "addOns"
    "UserPurchase" o|--|| "PriceDetails" : "Price"
    "UserPurchase" o|--|o "DiscountApplied" : "DiscountApplied"
    "UserPurchase" o|--|| "Purchase" : "Purchase"
    "UserPurchase" o|--|| "Object" : "Object"
    "Purchase" o{--}o "PurchaseInvoice" : "Invoice"
    "Purchase" o|--|| "User" : "Purchaser"
    "Purchase" o|--|| "User" : "POC"
    "Purchase" o|--|| "Customer" : "String"
    "Purchase" o|--|| "Offering" : "Offering"
    "Purchase" o{--}o "CancellationDetails" : "cancellationDetails"
    "Purchase" o|--|o "DiscountApplied" : "DiscountApplied"
    "Purchase" o{--}o "Payment" : "Payment"
    "Purchase" o|--|| "Object" : "Object"
    "Purchase" o|--|o "AddOnOfferingFeature" : "AddOnOfferingFeature"
    "Purchase" o{--}o "RefundRequest" : "RefundRequest"
    "Purchase" o{--}o "SslCommerzSession" : "SslCommerzSession"
    "Purchase" o|--|o "PromoCode" : "PromoCode"
    "Purchase" o|--|o "TravelAgencyService" : "TravelAgencyService"
    "Purchase" o{--}o "UserPurchase" : "UserPurchase"
    "PurchaseInvoice" o|--|| "Purchase" : "Purchase"
    "PurchaseInvoice" o|--|| "Object" : "Object"
    "CancellationDetails" o|--|| "CancelledBy" : "enum:cancelledBy"
    "CancellationDetails" o|--|| "Purchase" : "Purchase"
    "CancellationDetails" o|--|o "Voucher" : "Voucher"
    "DiscountApplied" o|--|| "Discount" : "Discount"
    "DiscountApplied" o{--}o "UserPurchase" : "UserPurchase"
    "DiscountApplied" o{--}o "Purchase" : "Purchase"
    "DiscountApplied" o|--|o "User" : "User"
    "DiscountApplied" o|--|| "Object" : "Object"
    "DiscountApplied" o|--|o "Payment" : "Payment"
    "Discount" o|--|| "DiscountType" : "enum:type"
    "Discount" o{--}o "DiscountApplied" : "DiscountApplied"
    "Discount" o{--}o "DynamicDiscount" : "DynamicDiscount"
    "Discount" o{--}o "VoucherDiscount" : "VoucherDiscount"
    "Discount" o{--}o "PurchaseDiscount" : "PurchaseDiscount"
    "Discount" o|--|| "Object" : "Object"
    "Discount" o{--}o "PromoCode" : "PromoCode"
    "Discount" o{--}o "Offering" : "Offering"
    "Discount" o{--}o "Voucher" : "Voucher"
    "DynamicDiscount" o|--|| "ConditionalOperator" : "enum:conditionalOperator"
    "DynamicDiscount" o|--|o "AggregatorOperator" : "enum:aggregator"
    "DynamicDiscount" o|--|| "DiscountType" : "enum:discountType"
    "DynamicDiscount" o|--|| "Discount" : "Discount"
    "VoucherDiscount" o|--|| "ServiceType" : "enum:serviceType"
    "VoucherDiscount" o|--|| "Service" : "serviceSubtype"
    "VoucherDiscount" o|--|| "Discount" : "Discount"
    "PurchaseDiscount" o|--|| "PurchaseDiscountType" : "enum:type"
    "PurchaseDiscount" o|--|| "Discount" : "Discount"
    "OfferingWishlist" o|--|| "User" : "user"
    "OfferingWishlist" o|--|o "OfferingType" : "enum:offeringType"
    "OfferingWishlist" o|--|| "Offering" : "Offering"
    "OfferingWishlist" o|--|| "Object" : "Object"
    "PhoneOtp" o|--|o "User" : "user"
    "Payment" o|--|o "Installment" : "Installment"
    "Payment" o|--|| "PaymentStatus" : "enum:paymentStatus"
    "Payment" o|--|o "PaymentMethod" : "enum:paymentMethod"
    "Payment" o{--}o "Media" : "media"
    "Payment" o|--|| "User" : "Payer"
    "Payment" o|--|| "Purchase" : "Purchase"
    "Payment" o|--|o "PromoCode" : "promoCode"
    "Payment" o|--|| "Object" : "Object"
    "Payment" o{--}o "Transaction" : "Transaction"
    "Payment" o{--}o "Order" : "Order"
    "Payment" o|--|| "Offering" : "Offering"
    "Payment" o{--}o "DiscountApplied" : "DiscountApplied"
    "Payment" o{--}o "SslCommerzSession" : "SSLCommerzSession"
    "Media" o|--|o "LocationDetails" : "LocationDetails"
    "Media" o|--|o "CollaborationDetails" : "CollaborationDetails"
    "Media" o|--|o "Payment" : "Payment"
    "Media" o|--|o "Object" : "Object"
    "Transaction" o|--|| "TransactionType" : "enum:transactionType"
    "Transaction" o|--|| "Payment" : "payment"
    "Installment" o|--|| "PaymentStatus" : "enum:status"
    "Installment" o{--}o "Payment" : "payment"
    "Installment" o|--|| "InstallmentDetails" : "InstallmentDetails"
    "Installment" o|--|| "Object" : "Object"
    "Voucher" o|--|o "VoucherType" : "enum:voucherType"
    "Voucher" o|--|o "VoucherStatus" : "enum:voucherStatus"
    "Voucher" o|--|| "ServiceType" : "enum:serviceType"
    "Voucher" o|--|| "TourType" : "enum:tourType"
    "Voucher" o|--|| "TourSubtype" : "enum:tourSubtype"
    "Voucher" o|--|| "OfferingType" : "enum:offeringType"
    "Voucher" o|--|o "User" : "user"
    "Voucher" o|--|| "Service" : "Service"
    "Voucher" o{--}o "CancellationDetails" : "CancellationDetails"
    "Voucher" o|--|| "Discount" : "Discount"
    "RefundRequest" o|--|| "RefundStatus" : "enum:status"
    "RefundRequest" o|--|o "RefundRequestType" : "enum:refundRequestType"
    "RefundRequest" o|--|o "RefundPolicy" : "refundPolicy"
    "RefundRequest" o|--|| "Purchase" : "packagePurchase"
    "RefundRequest" o|--|o "User" : "user"
    "RefundPolicy" o{--}o "GracePeriod" : "gracePeriods"
    "RefundPolicy" o{--}o "TourPackageService" : "package"
    "RefundPolicy" o{--}o "RefundRequest" : "refundRequest"
    "GracePeriod" o|--|o "RefundPolicy" : "refundPolicy"
    "Order" o|--|| "OrderStatus" : "enum:status"
    "Order" o|--|| "User" : "user"
    "Order" o{--}o "ProductOrder" : "products"
    "Order" o|--|o "Payment" : "Payment"
    "Order" o|--|| "Object" : "Object"
    "SslCommerzSession" o|--|o "Payment" : "Payment"
    "SslCommerzSession" o|--|o "Purchase" : "Purchase"
    "Itinerary" o|--|| "TourPackageService" : "Package"
    "Itinerary" o|--|o "Service" : "Service"
    "Partner" o|--|| "PartnerType" : "enum:partnerType"
    "Partner" o|--|| "PartnerSubtype" : "enum:partnerSubtype"
    "Partner" o{--}o "Venue" : "Venue"
    "Partner" o{--}o "UserGuide" : "UserGuide"
    "Partner" o{--}o "Organization" : "Organization"
    "Partner" o|--|o "ContactDetails" : "ContactDetails"
    "Partner" o{--}o "CostDetails" : "CostDetails"
    "Partner" o{--}o "Product" : "Product"
    "Partner" o{--}o "CollaborationDetails" : "CollaborationDetails"
    "Partner" o{--}o "Obligation" : "Obligation"
    "Partner" o{--}o "Contact" : "Contact"
    "ProductOrder" o|--|| "Order" : "order"
    "ProductOrder" o|--|| "Product" : "product"
    "Product" o|--|| "OfferingType" : "enum:offeringType"
    "Product" o|--|| "ProductType" : "enum:type"
    "Product" o|--|| "Offering" : "Offering"
    "Product" o|--|o "User" : "createdBy"
    "Product" o|--|o "Partner" : "supplier"
    "Product" o{--}o "ProductOrder" : "orders"
    "Product" o{--}o "Inventory" : "inventory"
    "Product" o{--}o "Feedback" : "feedback"
    "Inventory" o|--|o "Product" : "product"
    "TravelAgencyService" o|--|o "User" : "user"
    "TravelAgencyService" o{--}o "Feedback" : "feedback"
    "TravelAgencyService" o{--}o "Purchase" : "Purchase"
    "Feedback" o|--|| "FeedbackStatus" : "enum:feedbackStatus"
    "Feedback" o{--}o "Reply" : "replies"
    "Feedback" o|--|| "Entity" : "Entity"
    "Feedback" o|--|| "Post" : "Post"
    "Feedback" o|--|o "Product" : "Product"
    "Feedback" o|--|o "TravelAgencyService" : "TravelAgencyService"
    "Feedback" o{--}o "Object" : "Object"
    "Feedback" o{--}o "Offering" : "Offering"
    "Reply" o|--|| "User" : "repliedBy"
    "Reply" o|--|o "Feedback" : "feedback"
    "Reply" o|--|| "Post" : "Post"
    "Consultation" o|--|| "ConsultationStatus" : "enum:consultationStatus"
    "Consultation" o|--|| "ConsultationConversionStatus" : "enum:conversionStatus"
    "Consultation" o|--|| "Object" : "Object"
    "AuditLog" o|--|o "User" : "user"
    "AuditLog" o|--|| "Object" : "Object"
    "Notification" o|--}o "NotificationChannel" : "enum:channel"
    "Notification" o|--|o "NotificationType" : "enum:type"
    "Notification" o|--|o "NotificationPriority" : "enum:priority"
    "Notification" o|--|| "Object" : "Object"
    "Notification" o|--|| "User" : "User"
    "Notification" o|--|| "Entity" : "EmitterEntity"
    "UserSetting" o|--}o "NotificationChannel" : "enum:notificationChannels"
    "UserSetting" o|--|| "User" : "User"
    "UserSetting" o|--|| "Object" : "Object"
    "SiteSettings" o|--}o "NotificationChannel" : "enum:enabledNotificationChannels"
    "SiteSettings" o|--|| "Site" : "Site"
    "SiteSettings" o|--|| "Object" : "Object"
    "TokenBlacklist" o|--|| "Object" : "Object"
    "PromoCode" o|--|| "PromoCodeType" : "enum:type"
    "PromoCode" o|--|| "PromoCodeStatus" : "enum:status"
    "PromoCode" o|--|| "Discount" : "Discount"
    "PromoCode" o|--}o "OfferingType" : "enum:applicableTo"
    "PromoCode" o|--|| "Object" : "Object"
    "PromoCode" o{--}o "Purchase" : "packagePurchases"
    "PromoCode" o{--}o "Payment" : "payments"
    "PasswordResetToken" o|--|| "User" : "user"
```
