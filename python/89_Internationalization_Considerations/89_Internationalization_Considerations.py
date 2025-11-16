# This script demonstrates a basic example of internationalization using gettext.
import gettext

# This would typically be set up with a .mo file for the desired language.
# For this example, we'll just use the NullTranslations class.
t = gettext.NullTranslations()
_ = t.gettext

print(_("Hello, World!"))
