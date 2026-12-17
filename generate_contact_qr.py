import qrcode
import qrcode.image.svg


VCARD = """BEGIN:VCARD
VERSION:3.0
FN:Seint Seint Thu
N:Thu;Seint Seint;;;
TEL;TYPE=CELL,VOICE:+959899130317
EMAIL;TYPE=INTERNET:xiaoyuandevlab@gmail.com
TITLE:AI & Mobile Product Engineer
URL:https://seintseintthu-dev.web.app
END:VCARD
"""


qr = qrcode.QRCode(
    version=None,
    error_correction=qrcode.constants.ERROR_CORRECT_H,
    box_size=12,
    border=4,
)
qr.add_data(VCARD)
qr.make(fit=True)
qr.make_image(image_factory=qrcode.image.svg.SvgImage).save("contact-qr-code.svg")
