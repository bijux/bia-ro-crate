.DEFAULT_GOAL := help

include makes/product.mk

ifneq ($(filter bijux-std-checks bijux-standard-check,$(MAKECMDGOALS)),)
include makes/standards.mk
endif
